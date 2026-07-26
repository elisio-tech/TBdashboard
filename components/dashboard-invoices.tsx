"use client";

import { Button } from "@/components/ui/button";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DashboardCard } from "@/components/dashboard-card";
import { ArrowRightIcon } from "lucide-react";
import { Badge } from "./ui/badge";
import Link from "next/link";

const patients = [
  {
    id: "1045",
    patient: "Mateus Correia",
    entrydate: "10/04/2026",
    priority: "Alta",
    status: "Alta",
  },
  {
    id: "1044",
    patient: "Ana Fonseca Miranda",
    entrydate: "31/04/2026",
    priority: "Baixa",
    status: "Pending",
  },
  {
    id: "1043",
    patient: "Osvaldo Antunes",
    entrydate: "8/04/2026",
    priority: "Média",
    status: "Paid",
  },
  {
    id: "1042",
    patient: "Carlos Gouveia Sampaio",
    entrydate: "4/04/2026",
    priority: "Alta",
    status: "Overdue",
  },
] as const;

const priorityVariants = {
  Alta: "destructive",
  Média: "warning",
  Baixa: "secondary",
} as const;

export function DashboardInvoices() {
  return (
    <DashboardCard className="relative gap-0 md:col-span-2">
      <CardHeader className="border-b ">
        <CardTitle className="text-base">Pacientes cadastrados</CardTitle>
        <CardDescription>
          Novos pacientes adicionados no sistema.
        </CardDescription>
      </CardHeader>
      <CardContent className="mask-b-from-50% mask-b-to-100% px-0">
        <Table>
          <TableCaption className="sr-only">
            Recent patients with patient, priority, and status.
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead className="ps-6">Paciente</TableHead>
              <TableHead className="ps-6">Data de entrada</TableHead>
              <TableHead className="pe-6  tabular-nums">Prioridade</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.map((inv) => (
              <TableRow className="h-12 cursor-pointer" key={inv.id}>
                <TableCell className="text-muted-foreground tabular-nums">
                  #{inv.id}
                </TableCell>
                <TableCell className="max-w-40 truncate ps-6 font-medium">
                  {inv.patient}
                </TableCell>
                <TableCell className="max-w-40 truncate ps-6 font-medium">
                  {inv.entrydate}
                </TableCell>
                <TableCell className="pe-6  tabular-nums">
                  <Badge variant={priorityVariants[inv.priority]}>
                    {inv.priority}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      <div className="mask-t-from-30% absolute inset-x-0 bottom-0 flex h-1/5 items-center justify-center bg-background">
        <Button
          className="relative"
          variant="ghost"
          render={<Link href="/#" />}
          nativeButton={false}
        >
          Ver registros de pacientes
          <ArrowRightIcon aria-hidden="true" />
        </Button>
      </div>
    </DashboardCard>
  );
}
