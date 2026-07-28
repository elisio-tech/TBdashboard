'use client'

import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { createUser } from "@/services/users";
import { getFirebaseErrorMessage } from '@/lib/firebase/firebase-errors'

import { sileo } from "sileo";

export default function Users() {
  async function seedAdmin() {
    try {
      await createUser({
        fname: "System",
        lname: "Administrator",
        email: "admina@gmail.com",
        password: "Admin@123456",
        phone: "923010309",
        country: "Angola",
        gender: "male",
        role: "admin",
      });

      sileo.success({
        title: "Administrador criado com sucesso",
        fill: "black",
        styles: {
          title: "text-white!",
          description: "text-white/75!",
        },
      });
    } catch (error) {
      console.error(error);

      sileo.error({
        title: "Erro ao criar administrador",
        description: getFirebaseErrorMessage(error),
        fill: "black",
        styles: {
          title: "text-white!",
          description: "text-white/75!",
        },
      });
    }
  }

  return (
    <div>
      <AppShell>
        Users
        <div><Button onClick={seedAdmin}>create user</Button></div>
      </AppShell>
    </div>
  );
}
