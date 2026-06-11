import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { entriesStore, mockProjects } from "@/lib/mockData";
import { mockTimesheets } from "@/lib/mockData";

function recalcTimesheet(timesheetId: string) {
  const timesheet = mockTimesheets.find((ts) => ts.id === timesheetId);
  if (!timesheet) return;
  const totalHours = entriesStore
    .filter((e) => e.timesheetId === timesheetId)
    .reduce((sum, e) => sum + e.hours, 0);
  timesheet.totalHours = totalHours;
  if (totalHours === 0) {
    timesheet.status = "MISSING";
  } else if (totalHours >= timesheet.targetHours) {
    timesheet.status = "COMPLETED";
  } else {
    timesheet.status = "INCOMPLETE";
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; entryId: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, entryId } = await params;
  const idx = entriesStore.findIndex((e) => e.id === entryId && e.timesheetId === id);

  if (idx === -1) {
    return NextResponse.json({ error: "Entry not found" }, { status: 404 });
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

  entriesStore[idx] = {
    ...entriesStore[idx],
    projectId,
    projectName: project.name,
    typeOfWork,
    description,
    hours: Number(hours),
    date,
  };

  recalcTimesheet(id);

  return NextResponse.json(entriesStore[idx]);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string; entryId: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, entryId } = await params;
  const idx = entriesStore.findIndex((e) => e.id === entryId && e.timesheetId === id);

  if (idx === -1) {
    return NextResponse.json({ error: "Entry not found" }, { status: 404 });
  }

  entriesStore.splice(idx, 1);
  recalcTimesheet(id);

  return NextResponse.json({ success: true });
}
