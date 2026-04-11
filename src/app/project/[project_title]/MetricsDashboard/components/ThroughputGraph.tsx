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

export default function ThroughputGraph() { 
    return (
    <BarChart
  xAxis={[{ data: ['group A', 'group B', 'group C'] }]}
  series={[{ data: [4, 3, 5] }, { data: [1, 6, 3] }, { data: [2, 5, 6] }]}
  height={300}
    
/>
    );
}

