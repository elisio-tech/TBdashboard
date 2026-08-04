import { UserRole } from "@/lib/roles";

export type Gender = "male" | "female";

export interface UserData {
  id?: string;
  fname: string;
  lname: string;
  email: string;
  photoURL?: string;
  password: string;
  country: string;
  gender: Gender;
  phone?: string;
  role: UserRole;
  createdAt?: Date;
  updatedAt?: Date;
}
