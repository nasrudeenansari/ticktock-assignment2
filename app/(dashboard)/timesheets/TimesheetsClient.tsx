"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { PaginatedResponse, Timesheet, TimesheetStatus } from "@/types";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Select } from "@/components/ui/Select";
import { Pagination } from "@/components/ui/Pagination";
import { formatDateRange } from "@/lib/utils";

const STATUS_OPTIONS = [
  { value: "", label: "All Statuses" },
  { value: "COMPLETED", label: "Completed" },
  { value: "INCOMPLETE", label: "Incomplete" },
  { value: "MISSING", label: "Missing" },
];

const DATE_RANGE_OPTIONS = [
  { value: "", label: "All Time" },
  { value: "this-month", label: "This Month" },
  { value: "last-month", label: "Last Month" },
];

export function TimesheetsClient() {
  const [data, setData] = useState<PaginatedResponse<Timesheet> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const [status, setStatus] = useState<string>("");
  const [dateRange, setDateRange] = useState("");

  const fetchTimesheets = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: String(page),
        perPage: String(perPage),
        ...(status ? { status } : {}),
        ...(dateRange ? { dateRange } : {}),
      });
      const res = await fetch(`/api/timesheets?${params}`);
      if (!res.ok) throw new Error("Failed to load timesheets");
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError("Failed to load timesheets. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [page, perPage, status, dateRange]);

  useEffect(() => {
    fetchTimesheets();
  }, [fetchTimesheets]);

  const handleStatusChange = (val: string) => {
    setStatus(val);
    setPage(1);
  };
  const handleDateRangeChange = (val: string) => {
    setDateRange(val);
    setPage(1);
  };
  const handlePerPageChange = (val: number) => {
    setPerPage(val);
    setPage(1);
  };

  const getActionLabel = (status: TimesheetStatus) => {
    switch (status) {
      case "COMPLETED":
        return "View";
      case "INCOMPLETE":
        return "Update";
      case "MISSING":
        return "Create";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Timesheets</h1>

      {/* Filters */}
      <div className="flex gap-3 mb-6">
        <Select
          value={dateRange}
          onChange={handleDateRangeChange}
          options={DATE_RANGE_OPTIONS}
          placeholder="Date Range"
          className="w-44"
        />
        <Select
          value={status}
          onChange={handleStatusChange}
          options={STATUS_OPTIONS}
          placeholder="Status"
          className="w-40"
        />
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden border border-gray-100">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-32">
                <span className="flex items-center gap-1">
                  Week #
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  Date
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </th>
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-52">
                <span className="flex items-center gap-1">
                  Status
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </th>
              <th className="text-right px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-32">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: perPage }).map((_, i) => (
                <tr key={i} className="border-b border-gray-50 last:border-0">
                  <td className="px-6 py-4">
                    <div className="h-4 w-8 bg-gray-100 rounded animate-pulse" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 w-48 bg-gray-100 rounded animate-pulse" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-6 w-24 bg-gray-100 rounded-md animate-pulse" />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="h-4 w-12 bg-gray-100 rounded animate-pulse ml-auto" />
                  </td>
                </tr>
              ))
            ) : error ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-12 text-center text-red-500 text-sm"
                >
                  {error}
                </td>
              </tr>
            ) : data?.data.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-12 text-center text-gray-400 text-sm"
                >
                  No timesheets found. Try adjusting the filters.
                </td>
              </tr>
            ) : (
              data?.data.map((ts) => (
                <tr
                  key={ts.id}
                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {ts.weekNumber}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {formatDateRange(ts.startDate, ts.endDate)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={ts.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/timesheets/${ts.id}`}
                      className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      {getActionLabel(ts.status)}
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {data && data.totalPages > 0 && (
        <Pagination
          page={page}
          totalPages={data.totalPages}
          perPage={perPage}
          onPageChange={setPage}
          onPerPageChange={handlePerPageChange}
        />
      )}
    </div>
  );
}
