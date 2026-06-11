import { Project, Timesheet, TimesheetEntry, User } from "@/types";

export const mockUsers: User[] = [
  { id: "u1", name: "Nasrudeen Ansari", email: "nasrudeen@gmail.com" },
  { id: "u2", name: "Admin Smith", email: "admin@gmail.com" },
];

// Credentials for dummy login
export const mockCredentials = [
  { email: "nasrudeen@gmail.com", password: "password123", userId: "u1" },
  { email: "admin@gmail.com", password: "password123", userId: "u2" },
];

export const mockProjects: Project[] = [
  { id: "p1", name: "Homepage Redesign" },
  { id: "p2", name: "Mobile App" },
  { id: "p3", name: "API Integration" },
  { id: "p4", name: "Design System" },
  { id: "p5", name: "Client Portal" },
];

// Helper to generate ISO date strings
const date = (year: number, month: number, day: number) =>
  new Date(year, month - 1, day).toISOString().split("T")[0];

export const mockTimesheets: Timesheet[] = [
  {
    id: "ts1",
    weekNumber: 1,
    startDate: date(2024, 1, 1),
    endDate: date(2024, 1, 5),
    status: "COMPLETED",
    totalHours: 40,
    targetHours: 40,
  },
  {
    id: "ts2",
    weekNumber: 2,
    startDate: date(2024, 1, 8),
    endDate: date(2024, 1, 12),
    status: "COMPLETED",
    totalHours: 40,
    targetHours: 40,
  },
  {
    id: "ts3",
    weekNumber: 3,
    startDate: date(2024, 1, 15),
    endDate: date(2024, 1, 19),
    status: "INCOMPLETE",
    totalHours: 20,
    targetHours: 40,
  },
  {
    id: "ts4",
    weekNumber: 4,
    startDate: date(2024, 1, 22),
    endDate: date(2024, 1, 26),
    status: "COMPLETED",
    totalHours: 40,
    targetHours: 40,
  },
  {
    id: "ts5",
    weekNumber: 5,
    startDate: date(2024, 1, 29),
    endDate: date(2024, 2, 2),
    status: "MISSING",
    totalHours: 0,
    targetHours: 40,
  },
  {
    id: "ts6",
    weekNumber: 6,
    startDate: date(2024, 2, 5),
    endDate: date(2024, 2, 9),
    status: "COMPLETED",
    totalHours: 40,
    targetHours: 40,
  },
  {
    id: "ts7",
    weekNumber: 7,
    startDate: date(2024, 2, 12),
    endDate: date(2024, 2, 16),
    status: "COMPLETED",
    totalHours: 38,
    targetHours: 40,
  },
  {
    id: "ts8",
    weekNumber: 8,
    startDate: date(2024, 2, 19),
    endDate: date(2024, 2, 23),
    status: "INCOMPLETE",
    totalHours: 16,
    targetHours: 40,
  },
  {
    id: "ts9",
    weekNumber: 9,
    startDate: date(2024, 2, 26),
    endDate: date(2024, 3, 1),
    status: "MISSING",
    totalHours: 0,
    targetHours: 40,
  },
  {
    id: "ts10",
    weekNumber: 10,
    startDate: date(2024, 3, 4),
    endDate: date(2024, 3, 8),
    status: "COMPLETED",
    totalHours: 40,
    targetHours: 40,
  },
];

// Add more timesheets to simulate 99 pages
for (let i = 11; i <= 99; i++) {
  const weekStart = new Date(2024, 2, 11 + (i - 11) * 7);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 4);
  const statuses: Timesheet["status"][] = ["COMPLETED", "INCOMPLETE", "MISSING"];
  const status = statuses[i % 3];
  const totalHours = status === "COMPLETED" ? 40 : status === "INCOMPLETE" ? Math.floor(Math.random() * 30) + 5 : 0;

  mockTimesheets.push({
    id: `ts${i}`,
    weekNumber: i,
    startDate: weekStart.toISOString().split("T")[0],
    endDate: weekEnd.toISOString().split("T")[0],
    status,
    totalHours,
    targetHours: 40,
  });
}

export const mockEntries: TimesheetEntry[] = [
  // Week 1
  { id: "e1", timesheetId: "ts1", date: date(2024, 1, 1), projectId: "p1", projectName: "Homepage Redesign", typeOfWork: "Development", description: "Built the hero section and navigation", hours: 8 },
  { id: "e2", timesheetId: "ts1", date: date(2024, 1, 2), projectId: "p2", projectName: "Mobile App", typeOfWork: "Bug fixes", description: "Fixed crash on iOS 16", hours: 8 },
  { id: "e3", timesheetId: "ts1", date: date(2024, 1, 3), projectId: "p1", projectName: "Homepage Redesign", typeOfWork: "Design Review", description: "Reviewed mockups with design team", hours: 8 },
  { id: "e4", timesheetId: "ts1", date: date(2024, 1, 4), projectId: "p3", projectName: "API Integration", typeOfWork: "Development", description: "Integrated payment API endpoints", hours: 8 },
  { id: "e5", timesheetId: "ts1", date: date(2024, 1, 5), projectId: "p1", projectName: "Homepage Redesign", typeOfWork: "Testing", description: "Cross-browser testing and fixes", hours: 8 },

  // Week 3 (incomplete)
  { id: "e6", timesheetId: "ts3", date: date(2024, 1, 15), projectId: "p4", projectName: "Design System", typeOfWork: "Development", description: "Created button component library", hours: 8 },
  { id: "e7", timesheetId: "ts3", date: date(2024, 1, 16), projectId: "p4", projectName: "Design System", typeOfWork: "Development", description: "Added form components", hours: 4 },
  { id: "e8", timesheetId: "ts3", date: date(2024, 1, 17), projectId: "p5", projectName: "Client Portal", typeOfWork: "Bug fixes", description: "Fixed authentication issues", hours: 8 },

  // Week 4
  { id: "e9", timesheetId: "ts4", date: date(2024, 1, 22), projectId: "p1", projectName: "Homepage Redesign", typeOfWork: "Development", description: "Homepage Development", hours: 4 },
  { id: "e10", timesheetId: "ts4", date: date(2024, 1, 22), projectId: "p2", projectName: "Mobile App", typeOfWork: "Development", description: "Homepage Development", hours: 4 },
  { id: "e11", timesheetId: "ts4", date: date(2024, 1, 23), projectId: "p1", projectName: "Homepage Redesign", typeOfWork: "Development", description: "Homepage Development", hours: 4 },
  { id: "e12", timesheetId: "ts4", date: date(2024, 1, 23), projectId: "p3", projectName: "API Integration", typeOfWork: "Development", description: "Homepage Development", hours: 4 },
  { id: "e13", timesheetId: "ts4", date: date(2024, 1, 23), projectId: "p5", projectName: "Client Portal", typeOfWork: "Bug fixes", description: "Homepage Development", hours: 4 },
  { id: "e14", timesheetId: "ts4", date: date(2024, 1, 24), projectId: "p2", projectName: "Mobile App", typeOfWork: "Design Review", description: "Homepage Development", hours: 4 },
  { id: "e15", timesheetId: "ts4", date: date(2024, 1, 24), projectId: "p4", projectName: "Design System", typeOfWork: "Development", description: "Homepage Development", hours: 4 },
  { id: "e16", timesheetId: "ts4", date: date(2024, 1, 25), projectId: "p1", projectName: "Homepage Redesign", typeOfWork: "Testing", description: "Homepage Development", hours: 4 },
  { id: "e17", timesheetId: "ts4", date: date(2024, 1, 25), projectId: "p3", projectName: "API Integration", typeOfWork: "Development", description: "Homepage Development", hours: 4 },
  { id: "e18", timesheetId: "ts4", date: date(2024, 1, 26), projectId: "p2", projectName: "Mobile App", typeOfWork: "Development", description: "Homepage Development", hours: 4 },
  { id: "e19", timesheetId: "ts4", date: date(2024, 1, 26), projectId: "p5", projectName: "Client Portal", typeOfWork: "Development", description: "Homepage Development", hours: 4 },
];

// In-memory store (simulates a database for POST/PUT/DELETE)
export const entriesStore: TimesheetEntry[] = [...mockEntries];
let entryIdCounter = 100;

export const generateEntryId = () => `e${++entryIdCounter}`;
