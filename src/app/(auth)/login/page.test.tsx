import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import LoginPage from "./page";

const { signInSocial } = vi.hoisted(() => ({
  signInSocial: vi.fn(),
}));

vi.mock("@/lib/auth-client", () => ({
  authClient: { signIn: { social: signInSocial } },
  useAuth: () => ({ status: "unauthenticated", session: null }),
}));

// O toggle de tema depende de next-themes/ThemeProvider — irrelevante para estes testes.
vi.mock("@/ui/components/ui/theme-toggle", () => ({
  ThemeToggle: () => null,
}));

describe("LoginPage", () => {
  it("renderiza o hero da marca, o botão do Google e os links legais", () => {
    render(<LoginPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Direcciones" })).toBeInTheDocument();
    expect(screen.getByText(/Aplicativo para gerenciar endereços e cartões/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continuar com Google" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Termos de Uso" })).toHaveAttribute("href", "/terms");
    expect(screen.getByRole("link", { name: "Política de Privacidade" })).toHaveAttribute(
      "href",
      "/privacy",
    );
  });

  it("não exibe mensagem de erro no início", () => {
    render(<LoginPage />);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("aciona o login social com o Google ao clicar no botão", async () => {
    const user = userEvent.setup();
    signInSocial.mockResolvedValue({ error: null });
    render(<LoginPage />);

    await user.click(screen.getByRole("button", { name: "Continuar com Google" }));

    await waitFor(() =>
      expect(signInSocial).toHaveBeenCalledWith({ provider: "google", callbackURL: "/" }),
    );
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("exibe mensagem de erro quando o provedor Google recusa o login", async () => {
    const user = userEvent.setup();
    signInSocial.mockResolvedValue({ error: { message: "Provider rejected the request" } });
    render(<LoginPage />);

    await user.click(screen.getByRole("button", { name: "Continuar com Google" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Não foi possível entrar com o Google. Tente novamente.",
    );
  });

  it("exibe mensagem de erro quando a requisição de login falha", async () => {
    const user = userEvent.setup();
    signInSocial.mockRejectedValue(new Error("network down"));
    render(<LoginPage />);

    await user.click(screen.getByRole("button", { name: "Continuar com Google" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Não foi possível entrar com o Google. Tente novamente.",
    );
  });

  it("mostra estado de carregamento enquanto o login está em andamento", async () => {
    const user = userEvent.setup();
    signInSocial.mockReturnValue(new Promise(() => {}));
    render(<LoginPage />);

    await user.click(screen.getByRole("button", { name: "Continuar com Google" }));

    const loadingButton = await screen.findByRole("button", { name: "Entrando..." });
    expect(loadingButton).toBeDisabled();
  });
});
