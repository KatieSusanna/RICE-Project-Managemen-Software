import { BarChart } from '@mui/x-charts/BarChart';

export default function TimeInStatus() {
    return (
        <BarChart
      xAxis={[{ data: ['group A', 'group B', 'group C'] }]}
      series={[{ data: [4, 3, 5] }, { data: [1, 6, 3] }, { data: [2, 5, 6] }]}
      height={300}
    />
    );
}

//to do 

//get all task history and order by task_id and timestamp
//iterate through task history and calculate time in each status for each task
//group by sprint and calculate average time in status for each sprint