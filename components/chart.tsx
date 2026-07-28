"use client";

import {
  Label,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
} from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartData = [
  {
    month: "january",
    treatment: 92,
    abandoned: 50,
  },
];

const chartConfig = {
  treatment: {
    label: "Em Tratamento",
    color: "var(--chart-1)",
  },
  abandoned: {
    label: "Abandono",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function ChartRadialStacked() {
  const totalPatients =
    chartData[0].treatment + chartData[0].abandoned;

  return (
    <div className="flex w-full items-center justify-center">
      <ChartContainer
        config={chartConfig}
        className="w-full max-w-md aspect-square"
      >
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            data={chartData}
            endAngle={180}
            innerRadius="55%"
            outerRadius="80%"
          >
            <RadialBar
              dataKey="abandoned"
              stackId="a"
              fill="var(--color-abandoned)"
              cornerRadius={6}
              className="stroke-transparent stroke-2"
            />

            <RadialBar
              dataKey="treatment"
              stackId="a"
              fill="var(--color-treatment)"
              cornerRadius={6}
              className="stroke-transparent stroke-2"
            />

            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />

            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) {
                    return null;
                  }

                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        dy="-0.4em"
                        className="fill-foreground text-3xl font-bold"
                      >
                        {totalPatients}
                      </tspan>

                      <tspan
                        x={viewBox.cx}
                        dy="1.8em"
                        className="fill-muted-foreground text-sm"
                      >
                        Pacientes TB
                      </tspan>
                    </text>
                  );
                }}
              />
            </PolarRadiusAxis>
          </RadialBarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
