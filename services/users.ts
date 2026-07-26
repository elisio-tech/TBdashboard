import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

export async function createUserDocument(user: {
  uid: string;
  email: string;
  username: string;
  role: string;
}) {
  await setDoc(doc(db, "users", user.uid), {
    email: user.email,
    username: user.username,
    role: user.role,
    active: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}
