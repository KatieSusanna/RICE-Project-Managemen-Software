import { BarChart } from "@mui/x-charts/BarChart";


export type ThroughputProps = {
    sprint: number,
    numberOfTasks: number,
    totalEffortPoints: number,
    totalImpactPoints: number, 
    totalReachPonts: number, 
    }

export type ThroughputGraphProps = {
    throughputData: ThroughputProps[]
}


export default function ThroughputGraph({throughputData}: ThroughputGraphProps) { 
    const xLabels = throughputData.map((item) => `Sprint ${item.sprint}`);
    const numberOfTasksData = throughputData.map((item) => item.numberOfTasks);
    const effortPointsData = throughputData.map((item) => item.totalEffortPoints);
    const impactPointsData = throughputData.map((item) => item.totalImpactPoints);
    const reachPointsData = throughputData.map((item) => item.totalReachPonts);
    return (
      <div style={{ width: '100%', maxWidth: 900, background: '#23232a', borderRadius: 12, boxShadow: '0 2px 12px 0 rgba(0,0,0,0.08)', border: '1px solid #23232a', padding: 16, marginTop: 8 }}>
        <BarChart
            xAxis={[{ data: xLabels, tickLabelStyle: { fill: '#fff' } }]}
            series={[
              { data: numberOfTasksData, label: 'Number of Tasks', color: '#6366f1' },
              { data: effortPointsData, label: 'Total Effort Points', color: '#f59e42' },
              { data: impactPointsData, label: 'Total Impact Points', color: '#10b981' },
              { data: reachPointsData, label: 'Total Reach Points', color: '#f43f5e' }
            ]}
            height={320}
            sx={{
              '.MuiBarElement-root': { rx: 3 },
              '.MuiChartsAxis-tickLabel': { fill: '#fff' },
              '.MuiChartsAxis-line': { stroke: '#fff' },
              '.MuiChartsLegend-root, .MuiChartsLegend-series, .MuiChartsLegend-label': {
                color: '#f3f4f6',
                fill: '#f3f4f6',
              },
            }}
          />
      </div>
    )
}

