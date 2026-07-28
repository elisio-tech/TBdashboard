import { db } from "@/lib/firebase/config";
import { register } from "@/lib/firebase/auth";
import type { UserData } from "@/types/user";

import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";

export interface CreateUserData {
  fname: string;
  lname: string;
  email: string;
  password: string;
  phone: string;
  country: string;
  gender: "male" | "female" | "other";
  role: "admin" | "doctor" | "nurse" | "analyst";
}

const usersCollection = "users";

function getUserDocument(uid: string) {
  return doc(db, usersCollection, uid);
}

export async function createUser({ password, ...profile }: CreateUserData): Promise<string> {
  const { uid } = await register(profile.email, password);

  await setDoc(getUserDocument(uid), {
    ...profile,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return uid;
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
