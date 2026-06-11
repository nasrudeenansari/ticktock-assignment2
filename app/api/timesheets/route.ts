import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { mockTimesheets } from "@/lib/mockData";
import { TimesheetStatus } from "@/types";

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1", 10);
  const perPage = parseInt(searchParams.get("perPage") || "5", 10);
  const status = searchParams.get("status") as TimesheetStatus | null;
  const dateRange = searchParams.get("dateRange");

  let filtered = [...mockTimesheets];

  // Filter by status
  if (status) {
    filtered = filtered.filter((ts) => ts.status === status);
  }

  // Filter by date range (basic implementation)
  if (dateRange) {
    const now = new Date();
    if (dateRange === "this-month") {
      filtered = filtered.filter((ts) => {
        const start = new Date(ts.startDate);
        return start.getMonth() === now.getMonth() && start.getFullYear() === now.getFullYear();
      });
    } else if (dateRange === "last-month") {
      const lastMonth = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
      const year = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
      filtered = filtered.filter((ts) => {
        const start = new Date(ts.startDate);
        return start.getMonth() === lastMonth && start.getFullYear() === year;
      });
    }
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / perPage);
  const start = (page - 1) * perPage;
  const data = filtered.slice(start, start + perPage);

  return NextResponse.json({
    data,
    total,
    page,
    perPage,
    totalPages,
  });
}
