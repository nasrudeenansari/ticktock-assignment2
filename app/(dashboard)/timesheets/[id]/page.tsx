import { TimesheetDetailClient } from "./TimesheetDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function TimesheetDetailPage({ params }: Props) {
  const { id } = await params;
  return <TimesheetDetailClient timesheetId={id} />;
}
