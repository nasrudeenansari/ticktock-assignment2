"use client";

import { useEffect, useState } from "react";
import { Project, TimesheetEntry } from "@/types";

const WORK_TYPES = [
  "Bug fixes",
  "Development",
  "Design Review",
  "Testing",
  "Code Review",
  "Documentation",
  "Meeting",
  "Planning",
];

interface EntryFormProps {
  timesheetId: string;
  availableDates: string[];
  editEntry?: TimesheetEntry | null;
  onSuccess: () => void;
  onCancel: () => void;
  defaultDate?: string;
}

interface FormErrors {
  projectId?: string;
  typeOfWork?: string;
  description?: string;
  hours?: string;
  date?: string;
}

export function EntryForm({
  timesheetId,
  availableDates,
  editEntry,
  onSuccess,
  onCancel,
  defaultDate,
}: EntryFormProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectId, setProjectId] = useState(editEntry?.projectId || "");
  const [typeOfWork, setTypeOfWork] = useState(editEntry?.typeOfWork || "");
  const [description, setDescription] = useState(editEntry?.description || "");
  const [hours, setHours] = useState(editEntry?.hours || 4);
  const [date, setDate] = useState(editEntry?.date || defaultDate || availableDates[0] || "");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then(setProjects)
      .catch(console.error);
  }, []);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!projectId) newErrors.projectId = "Please select a project";
    if (!typeOfWork) newErrors.typeOfWork = "Please select a type of work";
    if (!description.trim()) newErrors.description = "Task description is required";
    if (hours < 0.5) newErrors.hours = "Hours must be at least 0.5";
    if (hours > 24) newErrors.hours = "Hours cannot exceed 24";
    if (!date) newErrors.date = "Please select a date";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setIsSubmitting(true);

    try {
      const url = editEntry
        ? `/api/timesheets/${timesheetId}/entries/${editEntry.id}`
        : `/api/timesheets/${timesheetId}/entries`;

      const res = await fetch(url, {
        method: editEntry ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, typeOfWork, description, hours, date }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save entry");
      }

      onSuccess();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Date */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-1.5">
          Date <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <select
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={`appearance-none w-full border rounded-xl px-4 py-3 pr-10 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.date ? "border-red-400 bg-red-50" : "border-gray-200 bg-white"
            }`}
          >
            {availableDates.map((d) => (
              <option key={d} value={d}>
                {new Date(d).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
      </div>

      {/* Select Project */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-1.5">
          Select Project <span className="text-red-500">*</span>{" "}
          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-gray-200 text-gray-500 text-xs font-normal ml-1">i</span>
        </label>
        <div className="relative">
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            className={`appearance-none w-full border rounded-xl px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.projectId ? "border-red-400 bg-red-50 text-red-700" : "border-gray-200 bg-white text-gray-700"
            }`}
          >
            <option value="">Project Name</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        {errors.projectId && <p className="mt-1 text-xs text-red-500">{errors.projectId}</p>}
      </div>

      {/* Type of Work */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-1.5">
          Type of Work <span className="text-red-500">*</span>{" "}
          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-gray-200 text-gray-500 text-xs font-normal ml-1">i</span>
        </label>
        <div className="relative">
          <select
            value={typeOfWork}
            onChange={(e) => setTypeOfWork(e.target.value)}
            className={`appearance-none w-full border rounded-xl px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.typeOfWork ? "border-red-400 bg-red-50 text-red-700" : "border-gray-200 bg-white text-gray-700"
            }`}
          >
            <option value="">Bug fixes</option>
            {WORK_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        {errors.typeOfWork && <p className="mt-1 text-xs text-red-500">{errors.typeOfWork}</p>}
      </div>

      {/* Task Description */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-1.5">
          Task description <span className="text-red-500">*</span>
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write text here ..."
          rows={5}
          className={`w-full border rounded-xl px-4 py-3 text-sm text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.description ? "border-red-400 bg-red-50" : "border-gray-200 bg-white"
          }`}
        />
        <p className="mt-1 text-xs text-gray-400">A note for extra info</p>
        {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description}</p>}
      </div>

      {/* Hours */}
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-1.5">
          Hours <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center gap-0">
          <button
            type="button"
            onClick={() => setHours((h) => Math.max(0.5, h - 0.5))}
            className="w-10 h-10 rounded-l-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 flex items-center justify-center text-lg font-medium transition-colors"
          >
            −
          </button>
          <div className="w-16 h-10 border-t border-b border-gray-200 bg-white flex items-center justify-center text-sm font-semibold text-gray-800">
            {hours}
          </div>
          <button
            type="button"
            onClick={() => setHours((h) => Math.min(24, h + 0.5))}
            className="w-10 h-10 rounded-r-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 flex items-center justify-center text-lg font-medium transition-colors"
          >
            +
          </button>
        </div>
        {errors.hours && <p className="mt-1 text-xs text-red-500">{errors.hours}</p>}
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-2 border-t border-gray-100">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
        >
          {isSubmitting ? "Saving..." : editEntry ? "Update entry" : "Add entry"}
        </button>
        <button
          onClick={onCancel}
          className="flex-1 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-6 rounded-xl transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
