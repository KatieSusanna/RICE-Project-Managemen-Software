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
    <BarChart
  xAxis={[{ data: xLabels }]}
  series={[
    { data: numberOfTasksData, label: 'Number of Tasks' },
    { data: effortPointsData, label: 'Total Effort Points' },
    { data: impactPointsData, label: 'Total Impact Points' },
    { data: reachPointsData, label: 'Total Reach Points' }
  ]}
  height={300}
    
/>
    )
}

