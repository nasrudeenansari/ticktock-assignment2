import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { entriesStore, generateEntryId, mockProjects } from "@/lib/mockData";
import { mockTimesheets } from "@/lib/mockData";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const entries = entriesStore.filter((e) => e.timesheetId === id);

  return NextResponse.json(entries);
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const timesheet = mockTimesheets.find((ts) => ts.id === id);
  if (!timesheet) {
    return NextResponse.json({ error: "Timesheet not found" }, { status: 404 });
  }

  const body = await request.json();
  const { projectId, typeOfWork, description, hours, date } = body;

  if (!projectId || !typeOfWork || !description || !hours || !date) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const project = mockProjects.find((p) => p.id === projectId);
  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const newEntry = {
    id: generateEntryId(),
    timesheetId: id,
    date,
    projectId,
    projectName: project.name,
    typeOfWork,
    description,
    hours: Number(hours),
  };

  entriesStore.push(newEntry);

  // Update timesheet hours
  const totalHours = entriesStore
    .filter((e) => e.timesheetId === id)
    .reduce((sum, e) => sum + e.hours, 0);
  timesheet.totalHours = totalHours;
  if (totalHours >= timesheet.targetHours) {
    timesheet.status = "COMPLETED";
  } else {
    timesheet.status = "INCOMPLETE";
  }

  return NextResponse.json(newEntry, { status: 201 });
}
