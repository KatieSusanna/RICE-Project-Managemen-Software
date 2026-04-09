"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ImpactVsEffortScatterChart from "./components/ImpactVSEffortGraph";

type ChartData = {
  x: number;
  y: number;
  id: string;
}
export default function MetricsDashboard() {
  const params = useParams();
  const projectTitle = decodeURIComponent(typeof params.project_title === "string" ? params.project_title : "");
  const [chartData, setChartData] = useState<ChartData[]>([]);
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
        const updatedChartData = Object.entries(data).map(([sprintId, values]) => {
          const v = values as { averageEffort: number; averageImpact: number };
          return {
            x: v.averageEffort,
            y: v.averageImpact,
            id: sprintId
          };
        });
        console.log("Transformed chart data:", updatedChartData);
        setChartData(updatedChartData);
        console.log("Updated chartData state:", chartData);
        
      } catch (error) {
        console.error("Error fetching project history:", error);
      }
    }

    fetchProjectHistory();
  }, []);

  return (
    <div>
      <h1>Metrics Dashboard</h1>
      <ImpactVsEffortScatterChart data={chartData} />
    </div>
  );
}

