"use client";

import { ScatterChart } from '@mui/x-charts/ScatterChart';
import { axisClasses } from '@mui/x-charts/ChartsAxis';
import Box from '@mui/material/Box';
import { ChartsTooltip } from '@mui/x-charts/ChartsTooltip';
import { ChartsLegend } from '@mui/x-charts/ChartsLegend';
import { useState } from 'react';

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

  const [showCompleted, setShowCompleted] = useState(true);
  const [showCommitted, setShowCommitted] = useState(true);

  const series = [
   
  ];

  if (showCommitted) {
    series.push({ 
      label: "Committed Effort vs Impact",
      data: allSprintsData,
      yAxisId: "leftAxis",
      color: "#8884d8",
      valueFormatter,
    })
  }

  if (showCompleted && completedSprintsData && completedSprintsData.length > 0) {
    series.push({
      label: "Completed Effort vs Impact",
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
    <Box sx={{ width: '100%', maxWidth: 600, height: 400, background: '#23232a', borderRadius: 12, boxShadow: 2, p: 2, mt: 2, overflow: 'hidden', border: '1px solid #23232a' }}>
      <h2 style={{ textAlign: 'center', marginBottom: 16, fontWeight: 600, color: '#f3f4f6' }}>Effort vs Impact by Sprint</h2>
      <ScatterChart
        series={series.map(s => ({
          ...s,
          markerSize: 7,
          markerShape: 'circle',
          showLine: true, 
          lineStyle: { strokeWidth: 2, stroke: s.color, strokeDasharray: '0' },
        }))}
        xAxis={[{ min: 0, max: 10, height: 28, label: "Effort", tickLabelStyle: { fill: '#fff' } }]}
        yAxis={[{ id: 'leftAxis', min: 0, max: 10, label: "Impact", tickLabelStyle: { fill: '#fff' } }]}
        sx={{
          [`& .${axisClasses.left}`]: {
            line: { stroke: '#fff' },
            text: { fill: '#fff' },
          },
          [`& .${axisClasses.bottom}`]: {
            line: { stroke: '#fff' },
            text: { fill: '#fff' },
          },
          '.MuiChartsLegend-root, .MuiChartsLegend-series, .MuiChartsLegend-label': {
            color: '#f3f4f6',
            fill: '#f3f4f6',
          },
        }}
        margin={{ top: 40, right: 40, bottom: 40, left: 60 }}
      >
        <ChartsTooltip />
        <ChartsLegend />
      </ScatterChart>

      <div style={{ display: "flex", gap: "12px", marginBottom: "12px", justifyContent: 'center' }}>
        <button className="px-3 py-1 rounded bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition" onClick={() => setShowCommitted(prev => !prev)}>
          {showCommitted ? "Hide Committed" : "Show Committed"}
        </button>
        <button className="px-3 py-1 rounded bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition" onClick={() => setShowCompleted(prev => !prev)}>
          {showCompleted ? "Hide Completed" : "Show Completed"}
        </button>
      </div>
    </Box>
  );
}
