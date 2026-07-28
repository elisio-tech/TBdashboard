import { doc, getDoc } from "firebase/firestore";

import { db } from "@/lib/firebase/config";
import type { UserRole } from "@/lib/roles";
import type { UserData } from "@/types/user";

export interface CreateUserData {
  fname: string;
  lname: string;
  email: string;
  password: string;
  phone: string;
  country: string;
  gender: "male" | "female" | "other";
  role: UserRole;
}

const usersCollection = "users";

function getUserDocument(uid: string) {
  return doc(db, usersCollection, uid);
}

export async function createUser(data: CreateUserData): Promise<string> {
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
