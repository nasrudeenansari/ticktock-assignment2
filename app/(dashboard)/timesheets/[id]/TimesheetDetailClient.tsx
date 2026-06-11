"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Timesheet, TimesheetEntry } from "@/types";
import {
  formatDateRange,
  formatDayLabel,
  groupEntriesByDate,
} from "@/lib/utils";
import { Modal } from "@/components/ui/Modal";
import { EntryForm } from "@/components/timesheets/EntryForm";

interface Props {
  timesheetId: string;
}

export function TimesheetDetailClient({ timesheetId }: Props) {
  const [timesheet, setTimesheet] = useState<Timesheet | null>(null);
  const [entries, setEntries] = useState<TimesheetEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editEntry, setEditEntry] = useState<TimesheetEntry | null>(null);
  const [defaultDate, setDefaultDate] = useState<string | undefined>();

  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [tsRes, entriesRes] = await Promise.all([
        fetch(`/api/timesheets/${timesheetId}`),
        fetch(`/api/timesheets/${timesheetId}/entries`),
      ]);
      if (!tsRes.ok) throw new Error("Timesheet not found");
      const [ts, ents] = await Promise.all([tsRes.json(), entriesRes.json()]);
      setTimesheet(ts);
      setEntries(ents);
    } catch (err) {
      setError("Failed to load timesheet.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [timesheetId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    const handler = () => setOpenMenuId(null);
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const handleDelete = async (entryId: string) => {
    setDeletingId(entryId);
    try {
      await fetch(`/api/timesheets/${timesheetId}/entries/${entryId}`, {
        method: "DELETE",
      });
      await fetchData();
    } catch (err) {
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  const openAddModal = (date?: string) => {
    setEditEntry(null);
    setDefaultDate(date);
    setIsModalOpen(true);
  };

  const openEditModal = (entry: TimesheetEntry) => {
    setEditEntry(entry);
    setDefaultDate(undefined);
    setIsModalOpen(true);
    setOpenMenuId(null);
  };

  const handleModalSuccess = async () => {
    setIsModalOpen(false);
    await fetchData();
  };

  const getWeekDates = (): string[] => {
    if (!timesheet) return [];
    const dates: string[] = [];
    const start = new Date(timesheet.startDate);
    const end = new Date(timesheet.endDate);
    const current = new Date(start);
    while (current <= end) {
      dates.push(current.toISOString().split("T")[0]);
      current.setDate(current.getDate() + 1);
    }
    return dates;
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-7 w-64 bg-gray-100 rounded" />
          <div className="h-4 w-40 bg-gray-100 rounded" />
          <div className="space-y-3 mt-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 bg-gray-50 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error || !timesheet) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <p className="text-red-500 text-sm mb-4">
          {error || "Timesheet not found"}
        </p>
        <Link
          href="/timesheets"
          className="text-blue-600 text-sm hover:underline"
        >
          Back to timesheets
        </Link>
      </div>
    );
  }

  const weekDates = getWeekDates();
  const groupedEntries = groupEntriesByDate(entries);
  const progressPct = Math.min(
    100,
    Math.round((timesheet.totalHours / timesheet.targetHours) * 100),
  );

  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Link
                href="/timesheets"
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">
                This week&apos;s timesheet
              </h1>
            </div>
            <p className="text-sm text-gray-400 ml-8">
              {formatDateRange(timesheet.startDate, timesheet.endDate)}
            </p>
          </div>

          {/* Hours progress */}
          <div className="text-right min-w-[120px]">
            <p className="text-sm font-semibold text-gray-700 mb-1">
              {timesheet.totalHours}/{timesheet.targetHours} hrs
            </p>
            <div className="w-32 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: progressPct >= 100 ? "#22c55e" : "#f97316",
                }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-0.5">{progressPct}%</p>
          </div>
        </div>

        {/* Daily entries */}
        <div className="mt-8 space-y-6">
          {weekDates.map((date) => {
            const dayEntries = groupedEntries[date] || [];
            return (
              <div key={date}>
                <h3 className="text-sm font-semibold text-gray-500 mb-3">
                  {formatDayLabel(date)}
                </h3>

                <div className="space-y-2">
                  {dayEntries.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-5 py-3.5 hover:border-gray-200 transition-colors"
                    >
                      <span className="flex-1 text-sm text-gray-700 truncate">
                        {entry.description}
                      </span>
                      <span className="text-sm text-gray-400 shrink-0">
                        {entry.hours} hrs
                      </span>
                      <span className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-lg text-xs text-gray-500 shrink-0">
                        {entry.projectName}
                      </span>

                      {/* 3-dot menu */}
                      <div className="relative shrink-0">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(
                              openMenuId === entry.id ? null : entry.id,
                            );
                          }}
                          className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                          aria-label="Entry options"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <circle cx="5" cy="12" r="1.5" />
                            <circle cx="12" cy="12" r="1.5" />
                            <circle cx="19" cy="12" r="1.5" />
                          </svg>
                        </button>

                        {openMenuId === entry.id && (
                          <div
                            className="absolute right-0 top-full mt-1 w-28 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-10"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              onClick={() => openEditModal(entry)}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(entry.id)}
                              disabled={deletingId === entry.id}
                              className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors disabled:opacity-50"
                            >
                              {deletingId === entry.id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Add task button */}
                  <button
                    onClick={() => openAddModal(date)}
                    className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-blue-200 bg-blue-50/50 rounded-xl px-5 py-3 text-sm text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors"
                  >
                    <span>+</span>
                    <span>Add new task</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editEntry ? "Edit Entry" : "Add New Entry"}
      >
        <EntryForm
          timesheetId={timesheetId}
          availableDates={weekDates}
          editEntry={editEntry}
          defaultDate={defaultDate}
          onSuccess={handleModalSuccess}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </>
  );
}
