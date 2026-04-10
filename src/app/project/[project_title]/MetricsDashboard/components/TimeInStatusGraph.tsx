"use client";

import { BarChart } from "@mui/x-charts/BarChart";

export type TimeInStatusProps = {
  status: string;
  timeInStatus: number;
};

type TimeInStatusGraphProps = {
  timeInStatus: TimeInStatusProps[];
};

export default function TimeInStatus({ timeInStatus }: TimeInStatusGraphProps) {
  const xLabels = timeInStatus.map((item) => item.status);
  const timeData = timeInStatus.map((item) => item.timeInStatus);
 

  return (
    <BarChart
      xAxis={[{ scaleType: "band", data: xLabels }]}
      series={[{ data: timeData }]}
      width={600}
      height={300}
    />
  );
}
