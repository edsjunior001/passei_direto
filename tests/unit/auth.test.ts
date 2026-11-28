import { webcrypto } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createLocalAccount,
  getSignedInUser,
  hasLocalAccount,
  signInLocally,
  signOutLocally,
} from "../../src/auth";

class MemoryStorage {
  private readonly values = new Map<string, string>();

  get length(): number {
    return this.values.size;
  }

  clear(): void {
    this.values.clear();
  }

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  key(index: number): string | null {
    return [...this.values.keys()][index] ?? null;
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }
}

beforeEach(() => {
  vi.stubGlobal("localStorage", new MemoryStorage());
  vi.stubGlobal("crypto", webcrypto);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("local account", () => {
  it("stores a password hash locally and restores the session after sign-in", async () => {
    const username = await createLocalAccount("  Marina  ", "senha123");
    const storedAccount = localStorage.getItem("passei-direto.account");

    expect(username).toBe("Marina");
    expect(hasLocalAccount()).toBe(true);
    expect(getSignedInUser()).toBe("Marina");
    expect(storedAccount).not.toContain("senha123");
    expect(JSON.parse(storedAccount ?? "{}")).toMatchObject({
      username: "Marina",
      salt: expect.any(String),
      passwordHash: expect.any(String),
    });

    signOutLocally();
    expect(getSignedInUser()).toBeNull();
    await expect(signInLocally("Marina", "senhaerrada")).rejects.toThrow(
      "Nome de usuário ou senha incorretos.",
    );
    await expect(signInLocally("Marina", "senha123")).resolves.toBe("Marina");
    expect(getSignedInUser()).toBe("Marina");
  });

  it("rejects invalid credentials and duplicate local accounts", async () => {
    await expect(createLocalAccount("ab", "senha123")).rejects.toThrow(
      "Informe um nome de usuário com pelo menos 3 caracteres.",
    );
    await expect(createLocalAccount("Marina", "123")).rejects.toThrow(
      "A senha deve ter pelo menos 6 caracteres.",
    );

    await createLocalAccount("Marina", "senha123");
    await expect(createLocalAccount("Outra", "senha456")).rejects.toThrow(
      "Já existe uma conta neste navegador. Entre com ela para continuar.",
    );
    await expect(signInLocally("Outra", "senha123")).rejects.toThrow(
      "Nome de usuário ou senha incorretos.",
    );
  });
});
