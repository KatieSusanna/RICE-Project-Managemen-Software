"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function MetricsDashboard() {
     const params = useParams();
    const projectTitle = decodeURIComponent(typeof params.project_title === "string" ? params.project_title : "");
  const [history, setHistory] = useState([]);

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
        console.log("Fetched project history data:", data);
        setHistory(data);
      } catch (error) {
        console.error("Error fetching project history:", error);
      }
    }

    fetchProjectHistory();
  }, []);

  return (
    <div>
      <h1>Metrics Dashboard</h1>
    </div>
  );
}

