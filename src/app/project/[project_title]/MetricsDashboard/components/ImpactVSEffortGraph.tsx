"use client";

import { ScatterChart } from '@mui/x-charts/ScatterChart';
import { axisClasses } from '@mui/x-charts/ChartsAxis';
import Box from '@mui/material/Box';

type ChartData = { x: number; y: number; id: string };

export default function ImpactVsEffortScatterChart({ data }: { data: ChartData[] }) {
  if (!data) {
  console.log("No data prop received!");
}
  return (
    <Box sx={{ width: '50%', height: 300 }}>
      <ScatterChart
        series={[
          {
            data: data,
            yAxisId: 'leftAxis',
          },
        ]}
        xAxis={[{ min: 0, height: 28 }]}
        yAxis={[
          { id: 'leftAxis', min: 0 },
        ]}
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
