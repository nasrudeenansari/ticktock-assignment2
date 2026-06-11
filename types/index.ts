export type TimesheetStatus = "COMPLETED" | "INCOMPLETE" | "MISSING";

export interface Timesheet {
  id: string;
  weekNumber: number;
  startDate: string;
  endDate: string;
  status: TimesheetStatus;
  totalHours: number;
  targetHours: number;
}

export interface TimesheetEntry {
  id: string;
  timesheetId: string;
  date: string;
  projectId: string;
  projectName: string;
  typeOfWork: string;
  description: string;
  hours: number;
}

export interface Project {
  id: string;
  name: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

export interface TimesheetsQuery {
  page?: number;
  perPage?: number;
  status?: TimesheetStatus | "";
  dateRange?: string;
}
