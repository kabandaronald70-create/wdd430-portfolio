import { NextRequest, NextResponse } from "next/server";
import { getProjects } from "@/app/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  // Added 'await' here
  const projects = await getProjects(type);

  return NextResponse.json(projects);
}
