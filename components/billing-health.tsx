import { Button } from "@/components/ui/button";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { DashboardCard } from "@/components/dashboard-card";
import { ChartRadialStacked } from "@/components/chart";

export function BillingHealth() {
  return (
    <DashboardCard className="gap-0">
      <CardHeader className="border-b">
        <CardTitle className="text-balance text-base">
          Adesão ao tratamento
        </CardTitle>
        <CardDescription className="text-pretty">
          Adesão e risco de abandono dos pacientes.
        </CardDescription>
      </CardHeader>
      <div className="flex h-full justify-center items-center px-0 ">
        <ChartRadialStacked />
      </div>
    </DashboardCard>
  );
}
