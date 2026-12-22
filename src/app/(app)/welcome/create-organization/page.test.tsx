import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fetchMock, replaceMock, useAuthMock } from "@/test/test-utils";
import CreateOrganizationPage from "./page";

function jsonResponse(data: unknown, { ok = true, status = 200 } = {}) {
  return { ok, status, json: async () => data } as Response;
}

vi.mock("next/navigation", async () => {
  const { replaceMock: r, pushMock: p } = await import("@/test/test-utils");
  return {
    useRouter: () => ({ replace: r, push: p }),
    useSearchParams: () => ({
      get: vi.fn((key: string) => (key === "token" ? "ABC123456" : null)),
    }),
  };
});

vi.mock("@/lib/auth-client", async () => {
  const { useAuthMock: u } = await import("@/test/test-utils");
  return {
    authClient: { signOut: vi.fn() },
    useAuth: u,
  };
});

function renderCreateOrg(status = "authenticated") {
  useAuthMock.mockReturnValue({ status, session: null });
  return render(<CreateOrganizationPage />);
}

beforeEach(() => {
  vi.clearAllMocks();
  global.fetch = fetchMock;
});

describe("CreateOrganizationPage", () => {
  it("mostra o indicador de carregamento enquanto a sessão é verificada", () => {
    renderCreateOrg("loading");

    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("redireciona para o login quando não há sessão", async () => {
    renderCreateOrg("unauthenticated");

    await waitFor(() => expect(replaceMock).toHaveBeenCalledWith("/login"));
  });

  it("renderiza o título da página após verificar organização", async () => {
    // Mock: usuário não tem organização
    fetchMock.mockResolvedValueOnce(jsonResponse({ organization: null }));
    // Mock: token válido
    fetchMock.mockResolvedValueOnce(
      jsonResponse({
        valid: true,
        type: "create",
        role: "owner",
        organizationId: null,
        canCreateOrganization: true,
        canJoinOrganization: false,
        expiresAt: "2027-01-01T00:00:00.000Z",
      }),
    );
    renderCreateOrg();

    await screen.findByRole("heading", { name: "Criar organização" });
  });
});
