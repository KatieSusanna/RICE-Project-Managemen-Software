"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ImpactVsEffortScatterChart from "./components/ImpactVSEffortGraph";
import TimeInStatus from "./components/TimeInStatusGraph";

type ChartData = {
  x: number;
  y: number;
  id: string;
}
export default function MetricsDashboard() {
  const params = useParams();
  const projectTitle = decodeURIComponent(typeof params.project_title === "string" ? params.project_title : "");
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [completedChartData, setCompletedChartData] = useState<ChartData[]>([]);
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
      try { 
        const res = await fetch(`/api/getTimeInStatus?projectTitle=${encodeURIComponent(projectTitle)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ projectTitle: projectTitle }),
        });
  
      } catch (error) {
        console.error("Error fetching time in status info:", error);
      } 

    }
    timeInStatusInfo();
  }, []);
  return (
    <div>
      <h1>Metrics Dashboard</h1>
      <ImpactVsEffortScatterChart allSprintsData={chartData} completedSprintsData={completedChartData} />
      <TimeInStatus />
    </div>
  );
}

