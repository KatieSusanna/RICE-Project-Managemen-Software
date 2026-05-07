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
  // Map numeric statuses to readable names if present
  const statusMap: Record<string, string> = {
    '1': 'To Do',
    '2': 'In Progress',
    '3': 'Blocked',
    '4': 'Done',
  };
  const xLabels = timeInStatus.map((item) => statusMap[item.status] || item.status);
  const timeData = timeInStatus.map((item) => item.timeInStatus);

  // Responsive width: if there are many statuses, use min(100vw, 600px), else 100%
  const barChartWidth = Math.min(Math.max(xLabels.length * 90, 400), 800); // 90px per bar, min 400, max 800

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <div style={{ minWidth: 320, width: barChartWidth }}>
          <BarChart
            xAxis={[{
              scaleType: "band",
              data: xLabels,
              tickLabelStyle: { fill: '#fff' },
              label: 'Status',
              labelStyle: { fill: '#fff', fontWeight: 600, fontSize: 16 },
            }]}
            series={[{ data: timeData, color: '#6366f1', label: 'Time in Status' }]}
            width={barChartWidth}
            height={400}
            sx={{
              '.MuiBarElement-root': { fill: '#6366f1' },
              '.MuiChartsAxis-tickLabel': { fill: '#fff' },
              '.MuiChartsAxis-label': { fill: '#fff', fontWeight: 600, fontSize: 16 },
              '.MuiChartsAxis-line': { stroke: '#fff' },
              '.MuiChartsAxis-root .MuiChartsAxis-tick': { stroke: '#fff' },
              '.MuiChartsLegend-root, .MuiChartsLegend-series, .MuiChartsLegend-label': {
                color: '#f3f4f6',
                fill: '#f3f4f6',
              },
            }}
          />
      </div>
    </div>
  );
}
