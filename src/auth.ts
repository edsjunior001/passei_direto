interface LocalAccount {
  username: string;
  salt: string;
  passwordHash: string;
}

const accountKey = "passei-direto.account";
const sessionKey = "passei-direto.session";
const passwordIterations = 120_000;

function readAccount(): LocalAccount | null {
  const rawAccount = localStorage.getItem(accountKey);
  if (!rawAccount) return null;

  const value: unknown = JSON.parse(rawAccount);
  if (
    typeof value !== "object" ||
    value === null ||
    !("username" in value) ||
    !("salt" in value) ||
    !("passwordHash" in value) ||
    typeof value.username !== "string" ||
    typeof value.salt !== "string" ||
    typeof value.passwordHash !== "string"
  ) {
    throw new Error("Os dados da conta local estão inválidos.");
  }

  return {
    username: value.username,
    salt: value.salt,
    passwordHash: value.passwordHash,
  };
}

function toBase64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes));
}

function fromBase64(value: string): Uint8Array<ArrayBuffer> {
  const binary = atob(value);
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

async function derivePasswordHash(
  password: string,
  salt: Uint8Array<ArrayBuffer>,
): Promise<string> {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Este navegador não oferece criptografia segura para a conta local.");
  }

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: passwordIterations,
      hash: "SHA-256",
    },
    key,
    256,
  );

  return toBase64(new Uint8Array(bits));
}

export function hasLocalAccount(): boolean {
  return readAccount() !== null;
}

export function getSignedInUser(): string | null {
  const account = readAccount();
  const signedInName = localStorage.getItem(sessionKey);

  return account && signedInName === account.username ? account.username : null;
}

export async function createLocalAccount(username: string, password: string): Promise<string> {
  const cleanUsername = username.trim();
  if (cleanUsername.length < 3) {
    throw new Error("Informe um nome de usuário com pelo menos 3 caracteres.");
  }
  if (password.length < 6) {
    throw new Error("A senha deve ter pelo menos 6 caracteres.");
  }
  if (readAccount()) {
    throw new Error("Já existe uma conta neste navegador. Entre com ela para continuar.");
  }

  const salt = crypto.getRandomValues(new Uint8Array(new ArrayBuffer(16)));
  const account: LocalAccount = {
    username: cleanUsername,
    salt: toBase64(salt),
    passwordHash: await derivePasswordHash(password, salt),
  };

  localStorage.setItem(accountKey, JSON.stringify(account));
  localStorage.setItem(sessionKey, cleanUsername);
  return cleanUsername;
}

export async function signInLocally(username: string, password: string): Promise<string> {
  const account = readAccount();
  if (!account) {
    throw new Error("Ainda não há uma conta local. Crie sua conta para começar.");
  }

  const passwordHash = await derivePasswordHash(password, fromBase64(account.salt));
  if (username.trim() !== account.username || passwordHash !== account.passwordHash) {
    throw new Error("Nome de usuário ou senha incorretos.");
  }

  localStorage.setItem(sessionKey, account.username);
  return account.username;
}

export function signOutLocally(): void {
  localStorage.removeItem(sessionKey);
}
