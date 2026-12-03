import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";

function respostaDaApi(id: number, advice: string) {
  return { ok: true, json: async () => ({ slip: { id, advice } }) };
}

describe("Advice generator", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("mostra um conselho ao carregar a página", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respostaDaApi(1, "Keep it simple")));

    render(<App />);

    expect(await screen.findByText(/Keep it simple/)).toBeInTheDocument();
    expect(screen.getByText(/ADVICE #1/)).toBeInTheDocument();
  });

  it("busca um novo conselho ao clicar no dado", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(respostaDaApi(1, "First advice"))
      .mockResolvedValueOnce(respostaDaApi(2, "Second advice"));
    vi.stubGlobal("fetch", fetchMock);

    render(<App />);
    await screen.findByText(/First advice/);

    await userEvent.click(screen.getByRole("button", { name: /get new advice/i }));

    expect(await screen.findByText(/Second advice/)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("mostra mensagem de erro quando a API falha", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("falhou")));

    render(<App />);

    expect(
      await screen.findByText(/Não foi possível carregar o conselho/)
    ).toBeInTheDocument();
  });
});