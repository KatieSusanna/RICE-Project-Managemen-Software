"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ImpactVsEffortScatterChart from "./components/ImpactVSEffortGraph";
import TimeInStatus from "./components/TimeInStatusGraph";
import ThroughputGraph from "./components/ThroughputGraph";


type ChartData = {
  x: number;
  y: number;
  id: string;
}

export type TimeInStatusProps = {
  status: string;
  timeInStatus: number;
};

export type ThroughputProps = {
    sprint: number,
    numberOfTasks: number,
    totalEffortPoints: number,
    totalImpactPoints: number, 
    totalReachPonts: number, 
    }


export default function MetricsDashboard() {
  const params = useParams();
  const projectTitle = decodeURIComponent(typeof params.project_title === "string" ? params.project_title : "");
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [completedChartData, setCompletedChartData] = useState<ChartData[]>([]);
  const [timeInStatusData, setTimeInStatusData] = useState<TimeInStatusProps[]>([]);
  const [throughputData, setThroughputData] = useState<ThroughputProps[]>([]);
  console.log("Rendering MetricsDashboard with chartData:", chartData);

  useEffect(() => {
    async function fetchProjectHistory() {
      try {
        const res = await fetch(`/api/getEffortVsImpact?projectTitle=${encodeURIComponent(projectTitle)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ projectTitle: projectTitle }),
        });

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(errorText || `Request failed with status ${res.status}`);
        }

        const data = await res.json();
        console.log("Received effort vs impact data:", data);
        const updatedChartData = Object.entries(data.allSprints).map(([sprintId, values]) => {
          const v = values as { averageEffort: number; averageImpact: number };
          return {
            x: v.averageEffort,
            y: v.averageImpact,
            id: sprintId
          };
        });

        const updatedCompletedChartData = Object.entries(data.completedSprints).map(([sprintId, values]) => {
          const v = values as { averageEffort: number; averageImpact: number };
          return {
            x: v.averageEffort,
            y: v.averageImpact,
            id: sprintId
          };
        });

        setCompletedChartData(updatedCompletedChartData);
       
        setChartData(updatedChartData);
        
        
      } catch (error) {
        console.error("Error fetching project history:", error);
      }
    }

    fetchProjectHistory();
  }, []);

  useEffect(() => {
    async function timeInStatusInfo() { 
      console.log("timeInStatusInfo called for projectTitle:", projectTitle);
      try { 
        const res = await fetch(`/api/getTimeInStatus?projectTitle=${encodeURIComponent(projectTitle)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ projectTitle: projectTitle }),
        });
        const text = await res.text();
        let data = {};
        try {
          data = JSON.parse(text);
        } catch (e) {
          console.error("Failed to parse JSON:", e);
        }


        const formattedAverages = Object.entries(data).map(([status, average]) => ({
          status,
          timeInStatus: typeof average === "number" ? average : Number(average)
        }));
        

        setTimeInStatusData(formattedAverages);

     
      } catch (error) {
        console.error("Error fetching time in status info:", error);
      } 
    }
    timeInStatusInfo();
  }, []);


  useEffect(() => { 
    async function fetchThroughputData() {
      try {
        const res = await fetch(`/api/getThroughput?projectTitle=${encodeURIComponent(projectTitle)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ projectTitle: projectTitle }),
        });
        
        const data = await res.json();
        setThroughputData(data.throughputData);
        console.log("Received throughput data:", data);
      } catch (error) {
        console.error("Error fetching throughput data:", error);
      } 
      }

      fetchThroughputData();
  }, []);
  return (
    <div>
      <h1>Metrics Dashboard</h1>
      <ImpactVsEffortScatterChart allSprintsData={chartData} completedSprintsData={completedChartData} />
      <TimeInStatus timeInStatus={timeInStatusData} />

      <ThroughputGraph throughputData={throughputData} />
    </div>
  );
}

