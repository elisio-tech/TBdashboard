import { db } from "@/lib/firebase/config";
import { doc, serverTimestamp, setDoc, getDoc } from "firebase/firestore";
import type { UserData } from "@/types/user";

import { register } from "@/lib/firebase/auth";

interface CreateUserData {
  fname: string;
  lname: string;
  email: string;
  password: string;
  phone: string;
  country: string;
  gender: "male" | "female" | "other";
  role: "admin" | "doctor" | "nurse" | "analyst";
}

export async function createUser(data: CreateUserData) {
  const user = await register(data.email, data.password);

  const uid = user.uid;

  await setDoc(doc(db, "users", uid), {
    fname: data.fname,
    lname: data.lname,
    email: data.email,
    phone: data.phone,
    country: data.country,
    gender: data.gender,
    role: data.role,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return uid;
}

// get users
export async function getUserProfile(
  uid: string
): Promise<UserData | null> {
  const snapshot = await getDoc(doc(db, "users", uid));

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...(snapshot.data() as Omit<UserData, "id">),
  };
}
