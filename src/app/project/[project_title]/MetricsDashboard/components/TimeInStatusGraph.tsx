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
    <div style={{ width: '100%', maxWidth: 600 }}>
      <BarChart
        xAxis={[{ scaleType: "band", data: xLabels, tickLabelStyle: { fill: 'var(--foreground)' } }]}
        series={[{ data: timeData, color: '#6366f1', label: 'Time in Status' }]}
        width={600}
        height={300}
        sx={{
          '.MuiBarElement-root': { fill: '#6366f1' },
          '.MuiChartsAxis-tickLabel': { fill: 'var(--foreground)' },
        }}
      />
    </div>
  );
}
