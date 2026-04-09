"use client";

import { ScatterChart } from '@mui/x-charts/ScatterChart';
import { axisClasses } from '@mui/x-charts/ChartsAxis';
import Box from '@mui/material/Box';

type ChartData = { x: number; y: number; id: string };

interface ImpactVsEffortScatterChartProps {
  allSprintsData: ChartData[];
  completedSprintsData: ChartData[];
}


export default function ImpactVsEffortScatterChart({ allSprintsData, completedSprintsData }: ImpactVsEffortScatterChartProps) {
  const valueFormatter = (point: any) => {
    if (!point || typeof point !== 'object' || !('id' in point)) return '';
    return `Sprint ${point.id}`;
  };

  const series = [
    {
      label: "All Sprints",
      data: allSprintsData,
      yAxisId: "leftAxis",
      color: "#8884d8",
      valueFormatter,
    }
  ];

  if (completedSprintsData && completedSprintsData.length > 0) {
    series.push({
      label: "Completed Sprints",
      data: completedSprintsData,
      yAxisId: "leftAxis",
      color: "#82ca9d",
      valueFormatter,
    });
  }

  if (!allSprintsData || allSprintsData.length === 0) {
    return <div>No sprint metrics available yet.</div>;
  }

  return (
    <Box sx={{ width: '50%', height: 300 }}>
      <ScatterChart
        series={series}
        xAxis={[{ min: 0, max: 10, height: 28, label: "Effort" }]}
        yAxis={[{ id: 'leftAxis', min: 0, max: 10, label: "Impact" }]}
        sx={{
          [`& .${axisClasses.left}`]: {
            line: { stroke: '#8884d8' },
            text: { fill: '#8884d8' },
          },
        }}
      />
    </Box>
  );
}
