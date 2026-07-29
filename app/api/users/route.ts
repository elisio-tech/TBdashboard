import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { z } from "zod";

import { SESSION_COOKIE_NAME } from "@/lib/auth/session";
import { getFirebaseAdminAuth, getFirebaseAdminDb } from "@/lib/firebase/admin";
import { getFirebaseErrorMessage } from "@/lib/firebase/firebase-errors";

const createUserSchema = z.object({
  fname: z.string().trim().min(1).max(100),
  lname: z.string().trim().min(1).max(100),
  email: z.email().trim(),
  password: z.string().min(8).max(128),
  phone: z.string().trim().min(1).max(30),
  country: z.string().trim().min(1).max(100),
  gender: z.enum(["male", "female", "other"]),
  role: z.enum(["admin", "doctor", "nurse", "lab", "manager"]),
});

export const runtime = "nodejs";

function errorResponse(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(request: NextRequest) {
  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionCookie) {
    return errorResponse("Não autenticado.", 401);
  }

  try {
    const auth = getFirebaseAdminAuth();
    const session = await auth.verifySessionCookie(sessionCookie, true);

    if (session.role !== "admin") {
      return errorResponse("Não tem permissão para criar utilizadores.", 403);
    }

    const parsedData = createUserSchema.safeParse(await request.json());
    if (!parsedData.success) {
      return errorResponse("Dados do utilizador inválidos.", 400);
    }

    const { password, role, ...profile } = parsedData.data;
    const user = await auth.createUser({
      email: profile.email,
      password,
    });

    try {
      await auth.setCustomUserClaims(user.uid, { role });
      await getFirebaseAdminDb().collection("users").doc(user.uid).set({
        ...profile,
        role,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });
    } catch (error) {
      await auth.deleteUser(user.uid);
      throw error;
    }

    return NextResponse.json({ uid: user.uid }, { status: 201 });
  } catch (error) {
    console.error("Erro ao criar utilizador:", error);
    return errorResponse(getFirebaseErrorMessage(error), 500);
  }
}
