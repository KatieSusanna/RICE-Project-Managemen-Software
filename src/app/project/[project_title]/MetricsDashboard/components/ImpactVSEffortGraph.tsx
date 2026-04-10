"use client";

import { ScatterChart } from '@mui/x-charts/ScatterChart';
import { axisClasses } from '@mui/x-charts/ChartsAxis';
import Box from '@mui/material/Box';
import { ChartsTooltip } from '@mui/x-charts/ChartsTooltip';
import { ChartsLegend } from '@mui/x-charts/ChartsLegend';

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
    <Box sx={{ width: '100%', maxWidth: 700, height: 450, background: '#f8fafc', borderRadius: 3, boxShadow: 2, p: 3, mt: 2 }}>
      <h2 style={{ textAlign: 'center', marginBottom: 16, fontWeight: 600, color: '#222' }}>Effort vs Impact by Sprint</h2>
      <ScatterChart
        series={series.map(s => ({
          ...s,
          markerSize: 12,
          markerShape: 'circle',
        }))}
        xAxis={[{ min: 0, max: 10, height: 28, label: "Effort" }]}
        yAxis={[{ id: 'leftAxis', min: 0, max: 10, label: "Impact" }]}
        sx={{
          [`& .${axisClasses.left}`]: {
            line: { stroke: '#8884d8' },
            text: { fill: '#8884d8' },
          },
          [`& .${axisClasses.bottom}`]: {
            line: { stroke: '#8884d8' },
            text: { fill: '#8884d8' },
          },
        }}
        margin={{ top: 40, right: 40, bottom: 40, left: 60 }}
      >
        <ChartsTooltip />
        <ChartsLegend />
      </ScatterChart>
    </Box>
  );
}
