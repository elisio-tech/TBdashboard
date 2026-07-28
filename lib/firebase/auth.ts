import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  User,
} from "firebase/auth";

import { firebaseApp } from "@/lib/firebase/config";

export const auth = getAuth(firebaseApp);

export function getCurrentUser(): Promise<User | null> {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
}

// sign in function
export async function login(email: string, password: string) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );

    return userCredential.user;
  } catch (error) {
    throw error;
  }
}

// loginOut
export async function logout() {
  try {
    await destroySession();
  } finally {
    await signOut(auth);
  }
}

export async function destroySession() {
  await fetch("/api/auth/session", { method: "DELETE" });
}

export async function createSession(user: User) {
  const idToken = await user.getIdToken();
  const response = await fetch("/api/auth/session", {
    method: "POST",
    headers: { Authorization: `Bearer ${idToken}` },
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("Muitas tentativas. Aguarde um minuto e tente novamente.");
    }

    throw new Error("Não foi possível criar a sessão.");
  }
}

// sign up function
export async function register(email: string, password: string) {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    return userCredential.user;
  } catch (error) {
    throw error;
  }
}
