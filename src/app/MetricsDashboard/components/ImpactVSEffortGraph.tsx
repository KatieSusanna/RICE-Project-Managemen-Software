"use client";

import { ScatterChart } from '@mui/x-charts/ScatterChart';
import { axisClasses } from '@mui/x-charts/ChartsAxis';
import Box from '@mui/material/Box';

const data1 = [
  { x: 100, y: 200, id: 1 },
  { x: 120, y: 100, id: 2 },
  { x: 170, y: 300, id: 3 },
  { x: 140, y: 250, id: 4 },
  { x: 150, y: 400, id: 5 },
  { x: 110, y: 280, id: 6 },
];


export default function ImpactVsEffortScatterChart() {
  return (
    <Box sx={{ width: '50%', height: 300 }}>
      <ScatterChart
        series={[
          {
            data: data1,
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
