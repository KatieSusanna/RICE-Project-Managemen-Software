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

  // Responsive width: if there are many statuses, use min(100vw, 600px), else 100%
  const barChartWidth = Math.min(Math.max(xLabels.length * 70, 320), 600); // 70px per bar, min 320, max 600

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <div style={{ minWidth: 320, width: barChartWidth }}>
          <BarChart
            xAxis={[{ scaleType: "band", data: xLabels, tickLabelStyle: { fill: '#fff' } }]}
            series={[{ data: timeData, color: '#6366f1', label: 'Time in Status' }]}
            width={barChartWidth}
            height={300}
            sx={{
              '.MuiBarElement-root': { fill: '#6366f1' },
              '.MuiChartsAxis-tickLabel': { fill: '#fff' },
              '.MuiChartsAxis-line': { stroke: '#fff' },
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
