import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AuthStatus } from "@/lib/auth-client";
import WelcomePage from "./page";

const { replaceMock, pushMock, signOutMock, useAuthMock } = vi.hoisted(() => ({
  replaceMock: vi.fn(),
  pushMock: vi.fn(),
  signOutMock: vi.fn(),
  useAuthMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: replaceMock, push: pushMock }),
}));

vi.mock("@/lib/auth-client", () => ({
  authClient: { signOut: signOutMock },
  useAuth: useAuthMock,
}));

const fetchMock = vi.fn();

function jsonResponse(data: unknown, { ok = true, status = 200 } = {}) {
  return { ok, status, json: async () => data } as Response;
}

/** Monta a página com o status de sessão informado. */
function renderWelcome(status: AuthStatus) {
  useAuthMock.mockReturnValue({ status, session: null });
  return render(<WelcomePage />);
}

/** Monta como autenticado já resolvido (sem organização) e vai direto ao token. */
async function renderAuthenticatedWithoutOrganization() {
  fetchMock.mockResolvedValueOnce(jsonResponse({ organization: null }));
  renderWelcome("authenticated");
  return {
    tokenInput: await screen.findByLabelText<HTMLInputElement>("Token de acesso", {
      selector: "input",
    }),
  };
}

const joinTokenInfo = {
  valid: true,
  type: "join",
  role: "member",
  organizationId: "org_1",
  canCreateOrganization: false,
  canJoinOrganization: true,
  expiresAt: "2027-01-01T00:00:00.000Z",
};

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
});

describe("WelcomePage", () => {
  it("mostra o indicador de carregamento enquanto a sessão é verificada", () => {
    renderWelcome("loading");

    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("redireciona para o login quando não há sessão", async () => {
    renderWelcome("unauthenticated");

    await waitFor(() => expect(replaceMock).toHaveBeenCalledWith("/login"));
  });

  it("redireciona para a organização quando o usuário já é membro", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ organization: { slug: "minha-congregacao" } }));
    renderWelcome("authenticated");

    await waitFor(() => expect(replaceMock).toHaveBeenCalledWith("/minha-congregacao"));
    expect(screen.queryByRole("heading", { name: "Digite seu token de acesso" })).toBeNull();
  });

  it("apresenta a tela de token quando o usuário não tem organização", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ organization: null }));
    renderWelcome("authenticated");

    expect(
      await screen.findByRole("heading", { level: 1, name: "Digite seu token de acesso" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Peça um token ao administrador/)).toBeInTheDocument();
  });

  it("oferece a exclusão de conta quando a verificação de organização falha", async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse({ error: "Not found" }, { ok: false, status: 404 }),
    );
    renderWelcome("authenticated");

    expect(
      await screen.findByRole("heading", { name: "Você não possui uma organização" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Excluir minha conta" })).toBeInTheDocument();
  });

  it("normaliza o token digitado e só habilita a validação com 9 caracteres", async () => {
    const user = userEvent.setup();
    const { tokenInput } = await renderAuthenticatedWithoutOrganization();

    await user.type(tokenInput, "abc-12345");

    expect(tokenInput).toHaveValue("ABC12345");
    expect(screen.getByRole("button", { name: "Validar token" })).toBeDisabled();
  });

  it("valida um token de entrada e mostra o card de entrar na organização", async () => {
    const user = userEvent.setup();
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ organization: null }))
      .mockResolvedValueOnce(jsonResponse(joinTokenInfo));
    renderWelcome("authenticated");

    const tokenInput = await screen.findByLabelText<HTMLInputElement>("Token de acesso", {
      selector: "input",
    });
    await user.type(tokenInput, "ABC123456");

    const validateButton = screen.getByRole("button", { name: "Validar token" });
    expect(validateButton).toBeEnabled();
    await user.click(validateButton);

    expect(
      await screen.findByRole("heading", { name: "Entrar na organização" }),
    ).toBeInTheDocument();
    expect(screen.getByText("membro")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/tokens/validate",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ token: "ABC123456" }),
      }),
    );
  });

  it("mostra o erro retornado pela API quando o token é inválido", async () => {
    const user = userEvent.setup();
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ organization: null }))
      .mockResolvedValueOnce(jsonResponse({ error: "Token inválido" }, { ok: false, status: 400 }));
    renderWelcome("authenticated");

    const tokenInput = await screen.findByLabelText<HTMLInputElement>("Token de acesso", {
      selector: "input",
    });
    await user.type(tokenInput, "ABC123456");
    await user.click(screen.getByRole("button", { name: "Validar token" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Token inválido");
    expect(screen.getByRole("button", { name: "Validar token" })).toBeInTheDocument();
  });

  it("cria uma organização a partir do token e navega para o novo slug", async () => {
    const user = userEvent.setup();
    const createTokenInfo = {
      ...joinTokenInfo,
      type: "create",
      role: "owner",
      organizationId: null,
      canCreateOrganization: true,
      canJoinOrganization: false,
    };
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ organization: null }))
      .mockResolvedValueOnce(jsonResponse(createTokenInfo))
      .mockResolvedValueOnce(jsonResponse({ organizationSlug: "minha-congregacao" }));
    renderWelcome("authenticated");

    const tokenInput = await screen.findByLabelText<HTMLInputElement>("Token de acesso", {
      selector: "input",
    });
    await user.type(tokenInput, "ABC123456");
    await user.click(screen.getByRole("button", { name: "Validar token" }));

    await user.click(await screen.findByRole("button", { name: "Criar organização" }));

    const nameInput = screen.getByLabelText("Nome da organização");
    await user.type(nameInput, "Minha Congregação");
    expect(screen.getByLabelText("Slug")).toHaveValue("minha-congregacao");

    await user.click(screen.getByRole("button", { name: "Criar" }));

    await waitFor(() => expect(pushMock).toHaveBeenCalledWith("/minha-congregacao"));
    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/organizations/create",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          token: "ABC123456",
          name: "Minha Congregação",
          slug: "minha-congregacao",
        }),
      }),
    );
  });

  it("abre o dialog de exclusão de conta e o fecha pelo botão Cancelar", async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValueOnce(
      jsonResponse({ error: "Not found" }, { ok: false, status: 404 }),
    );
    renderWelcome("authenticated");

    const openButton = await screen.findByRole("button", { name: "Excluir minha conta" });
    await user.click(openButton);

    const dialog = await screen.findByRole("dialog");
    expect(
      within(dialog).getByRole("heading", { name: "Excluir minha conta" }),
    ).toBeInTheDocument();
    expect(within(dialog).getByText(/não pode ser desfeita/)).toBeInTheDocument();

    await user.click(within(dialog).getByRole("button", { name: "Cancelar" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("fecha o dialog de exclusão ao pressionar Escape", async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValueOnce(
      jsonResponse({ error: "Not found" }, { ok: false, status: 404 }),
    );
    renderWelcome("authenticated");

    await user.click(await screen.findByRole("button", { name: "Excluir minha conta" }));
    await screen.findByRole("dialog");

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("exclui a conta, encerra a sessão e retorna ao login", async () => {
    const user = userEvent.setup();
    signOutMock.mockImplementation(
      async (options?: { fetchOptions?: { onSuccess?: () => void } }) => {
        options?.fetchOptions?.onSuccess?.();
      },
    );
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ error: "Not found" }, { ok: false, status: 404 }))
      .mockResolvedValueOnce(jsonResponse({}));
    renderWelcome("authenticated");

    await user.click(await screen.findByRole("button", { name: "Excluir minha conta" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Excluir minha conta" }));

    await waitFor(() =>
      expect(fetchMock).toHaveBeenLastCalledWith(
        "/api/users/delete",
        expect.objectContaining({ method: "DELETE" }),
      ),
    );
    await waitFor(() => expect(signOutMock).toHaveBeenCalled());
    await waitFor(() => expect(replaceMock).toHaveBeenCalledWith("/login"));
  });

  it("exibe o erro da API quando a exclusão de conta falha", async () => {
    const user = userEvent.setup();
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ error: "Not found" }, { ok: false, status: 404 }))
      .mockResolvedValueOnce(
        jsonResponse({ error: "Erro ao excluir conta" }, { ok: false, status: 500 }),
      );
    renderWelcome("authenticated");

    await user.click(await screen.findByRole("button", { name: "Excluir minha conta" }));
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Excluir minha conta" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Erro ao excluir conta");
    expect(signOutMock).not.toHaveBeenCalled();
  });
});
