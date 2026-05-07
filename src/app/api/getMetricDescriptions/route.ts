import { NextRequest, NextResponse } from "next/server";
import { getProjectInfo, getMetricDescriptions } from "@/app/lib/data";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const projectTitle = searchParams.get("projectTitle");
  if (!projectTitle) {
    return NextResponse.json({ error: "Missing projectTitle" }, { status: 400 });
  }

  const projectInfo = await getProjectInfo(projectTitle);
  if (!projectInfo) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const metrics = await getMetricDescriptions(projectInfo.project_id);

  console.log("Fetched metric descriptions for project:", projectTitle, metrics);


  
  return NextResponse.json({ metrics });
} 