"use client";

import { useRouter } from "next/navigation";

import { useState, useEffect } from "react";

import { getCurrentUser, logout } from "@/lib/firebase/auth";
import { getUserProfile } from "@/services/users";
import { UserData } from "@/types/UserData";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { User } from "firebase/auth";

import { UserIcon, SettingsIcon, LogOutIcon } from "lucide-react";

export function NavUser() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserData | null>(null);

  useEffect(() => {
    async function loadUser() {
      const currentUser = await getCurrentUser();

      if (!currentUser) return;

      setUser(currentUser);

      const userProfile = await getUserProfile(currentUser.uid);

      setProfile(userProfile);
    }

    loadUser();
  }, []);

  if (!user) return null;

  async function handleLogout() {
    try {
      await logout();

      router.replace("/login");
    } catch (error) {
      console.error("Erro ao sair:", error);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className="rounded-full focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
          >
            <Avatar className="size-8">
              <AvatarImage src={user.photoURL ?? ""} />
              <AvatarFallback>
                {(profile?.fname.charAt(0) ?? "A").toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </button>
        }
      />

      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center gap-3 px-2 py-2">
            <Avatar className="size-10">
              <AvatarImage src={user.photoURL ?? ""} />
              <AvatarFallback>
                {(profile?.fname.charAt(0) ?? "A").toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div>
              <span className="font-medium text-foreground">
                {profile?.fname} {profile?.lname}
              </span>

              <br />

              <div className="max-w-full overflow-hidden text-ellipsis whitespace-nowrap text-muted-foreground text-xs">
                {user.email}
              </div>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem>
            <UserIcon />
            Meu perfil
          </DropdownMenuItem>

          <DropdownMenuItem>
            <SettingsIcon />
            Definições
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem
            variant="destructive"
            className="cursor-pointer"
            onClick={handleLogout}
          >
            <LogOutIcon />
            Sair
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
