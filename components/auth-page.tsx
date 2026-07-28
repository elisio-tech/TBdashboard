"use client";

import { getFirebaseErrorMessage } from "@/lib/firebase/firebase-errors";

import { createSession, login } from "@/lib/firebase/auth";

import { sileo } from "sileo";

import { useRouter } from "next/navigation";

import { LogoIcon } from "@/components/logo";

import z from "zod";

import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { FloatingPaths } from "@/components/floating-paths";
import { ShieldUser, AtSignIcon } from "lucide-react";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";

const loginSchema = z.object({
  email: z.string().email("Informe um email válido"),
  password: z
    .string()
    .min(6, "A palavra passe deve ter pelo menos 6 caracteres"),
});

export function AuthPage() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const validation = loginSchema.safeParse({
      email,
      password,
    });

    if (!validation.success) {
      const fieldErrors = validation.error.flatten().fieldErrors;

      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      });

      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const user = await login(validation.data.email, validation.data.password);
      await createSession(user);

      sileo.success({
        title: "Login com sucesso",
        fill: "black",
        styles: {
          title: "text-white!",
          description: "text-white/75!",
        },
      });

      router.push("/");
    } catch (error) {
      console.log(error);

      sileo.error({
        title: "Erro ao fazer login",
        description: getFirebaseErrorMessage(error),
        fill: "black",
        styles: {
          title: "text-white!",
          description: "text-white/75!",
        },
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative md:h-screen md:overflow-hidden lg:grid lg:grid-cols-2">
      <div className="relative hidden h-full flex-col border-r bg-secondary p-10 lg:flex dark:bg-secondary/20">
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-background" />
        <div className="flex items-center space-x-2">
          <LogoIcon className="w-4" />
          <span className="font-medium text-foreground!">Hospital</span>
        </div>

        <div className="z-10 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-xl">
              &ldquo;Esta plataforma permite que os profissionais de saúde
              monitorizem, acompanhem e gerenciem os casos de tuberculose com
              maior precisão e eficiência.&rdquo;
            </p>
            <footer className="font-mono font-semibold text-sm">
              Hospital
            </footer>
          </blockquote>
        </div>
        <div className="absolute inset-0">
          <FloatingPaths position={1} />
          <FloatingPaths position={-1} />
        </div>
      </div>
      <div className="relative flex min-h-screen flex-col justify-center px-8">
        {/* Top Shades */}
        <div
          aria-hidden
          className="absolute inset-0 isolate -z-10 opacity-60 contain-strict"
        >
          <div className="absolute top-0 right-0 h-320 w-140 -translate-y-87.5 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,--theme(--color-foreground/.06)_0,hsla(0,0%,55%,.02)_50%,--theme(--color-foreground/.01)_80%)]" />
          <div className="absolute top-0 right-0 h-320 w-60 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,--theme(--color-foreground/.04)_0,--theme(--color-foreground/.01)_80%,transparent_100%)] [translate:5%_-50%]" />
          <div className="absolute top-0 right-0 h-320 w-60 -translate-y-87.5 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,--theme(--color-foreground/.04)_0,--theme(--color-foreground/.01)_80%,transparent_100%)]" />
        </div>

        <div className="mx-auto space-y-4 sm:w-sm">
          <div className="flex items-center space-x-2">
            <LogoIcon className="w-4" />
            <span className="font-medium text-foreground!">Hospital</span>
          </div>
          <div className="flex flex-col space-y-1">
            <h1 className="font-bold text-2xl tracking-wide">Fazer login</h1>
            <p className="text-base text-muted-foreground">
              Fazer login com email e password
            </p>
          </div>
          <div className="space-y-2"></div>

          <form className="space-y-2" onSubmit={handleSubmit}>
            <div className="mb-4">
              <p className="text-start text-muted-foreground text-xs">Email*</p>
              <InputGroup>
                <InputGroupInput
                  placeholder="exemplo@gmail.com"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);

                    setErrors((prev) => ({
                      ...prev,
                      email: undefined,
                    }));
                  }}
                  aria-invalid={!!errors.email}
                />
                <InputGroupAddon align="inline-start">
                  <AtSignIcon />
                </InputGroupAddon>
              </InputGroup>
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            <div className="mb-4">
              <p className="text-start text-muted-foreground text-xs">
                Password*
              </p>
              <InputGroup>
                <InputGroupInput
                  placeholder="palavra passe"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);

                    setErrors((prev) => ({
                      ...prev,
                      password: undefined,
                    }));
                  }}
                  aria-invalid={!!errors.password}
                />
                <InputGroupAddon align="inline-start">
                  <ShieldUser />
                </InputGroupAddon>
              </InputGroup>
              {errors.password && (
                <p className="text-sm text-red-500">{errors.password}</p>
              )}
            </div>

            <Button
              className="w-full cursor-pointer"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner className="mr-2" />
                  Entrando...
                </>
              ) : (
                "Entrar"
              )}
            </Button>
          </form>
          <p className="mt-8 text-muted-foreground text-sm">
            Ao continuar, você concorda com os Termos de Serviço e a Política de
            Privacidade.
          </p>
        </div>
      </div>
    </main>
  );
}
