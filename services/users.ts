//import { getFirebaseErrorMessage } from "@/lib/firebase/firebase-errors";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

import type { UserData } from "@/types/user";

const usersCollection = "users";

function getUserDocument(uid: string) {
  return doc(db, usersCollection, uid);
}

export async function createUser(data: UserData): Promise<string> {
  const response = await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const responseData = (await response.json().catch(() => null)) as {
    error?: string;
    uid?: string;
  } | null;

  if (!response.ok || !responseData?.uid) {
    throw new Error(responseData?.error ?? "Não foi possível criar o utilizador.");
  }

  return responseData.uid;
}

export async function getUserProfile(uid: string): Promise<UserData | null> {
  const userSnapshot = await getDoc(getUserDocument(uid));

  if (!userSnapshot.exists()) {
    return null;
  }

  return {
    id: userSnapshot.id,
    ...(userSnapshot.data() as Omit<UserData, "id">),
  };
}
