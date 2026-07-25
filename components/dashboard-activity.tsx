import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DashboardCard } from "@/components/dashboard-card";
import {
  CreditCardIcon,
  UserPlusIcon,
  FileTextIcon,
  RocketIcon,
} from "lucide-react";

const items = [
  {
    title: "Dr. João realizou uma consulta",
    time: "Hoje às 10:30",
    icon: <CreditCardIcon />,
  },
  {
    title: "Exame #927-234 ficou disponível",
    time: "Hoje às 14:45",
    icon: <UserPlusIcon />,
  },
  {
    title: "Tratamento atualizado — Pedro José",
    time: "Ontem",
    icon: <FileTextIcon />,
  },
  {
    title: "Novo acompanhamento iniciado — Ana Maria",
    time: "Há 2 dias",
    icon: <RocketIcon />,
  },
] as const;

export function DashboardActivity() {
  return (
    <DashboardCard className="gap-0">
      <CardHeader className="border-b  mt-0.5">
        <CardTitle>Registro de atividades</CardTitle>
        <CardDescription>
          Histórico de atividades dos últimos 7 dias
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0">
        <ul className="flex flex-col divide-y divide-border">
          {items.map((item) => (
            <li className="flex h-16 items-center gap-3 px-6" key={item.title}>
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center [&_svg]:size-4"
              >
                {item.icon}
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="line-clamp-1 text-pretty text-foreground text-sm leading-snug">
                  {item.title}
                </p>
                <p className="text-muted-foreground text-xs">{item.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </DashboardCard>
  );
}
