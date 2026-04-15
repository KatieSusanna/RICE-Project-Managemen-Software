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
  }, [projectTitle]);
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
  }, [projectTitle]);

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
  }, [projectTitle]);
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
  }, [projectTitle]);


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
  }, [projectTitle]);
    return (
      <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-10 text-[var(--foreground)] drop-shadow-lg tracking-tight">Metrics Dashboard</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white/90 dark:bg-[var(--background)] rounded-2xl shadow-xl p-4 md:p-8 flex flex-col items-center w-full max-w-full overflow-x-auto">
              <h2 className="text-2xl font-semibold mb-4 text-[var(--foreground)]">Effort vs Impact</h2>
              <div className="w-full max-w-[600px]">
                <ImpactVsEffortScatterChart allSprintsData={chartData} completedSprintsData={completedChartData} />
              </div>
            </div>
            <div className="bg-white/90 dark:bg-[var(--background)] rounded-2xl shadow-xl p-4 md:p-8 flex flex-col items-center w-full max-w-full overflow-x-auto">
              <h2 className="text-2xl font-semibold mb-4 text-[var(--foreground)]">Time In Status</h2>
              <div className="w-full max-w-[600px]">
                <TimeInStatus timeInStatus={timeInStatusData} />
              </div>
            </div>
          </div>
          <div className="bg-white/90 dark:bg-[var(--background)] rounded-2xl shadow-xl p-4 md:p-8 flex flex-col items-center w-full max-w-full overflow-x-auto">
            <h2 className="text-2xl font-semibold mb-4 text-[var(--foreground)]">Throughput</h2>
            <div className="w-full max-w-[900px]">
              <ThroughputGraph throughputData={throughputData} />
            </div>
          </div>
        </div>
      </div>
    );
}

