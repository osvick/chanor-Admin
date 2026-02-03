import UserAction from "./UserAction";
import UserTable from "./UserTable";

export interface AnalyticsViewProps {
  data: any;
  isLoading: boolean;
  isError: boolean;
}

export default function AnalyticsView({
  data,
  isLoading,
  isError,
}: AnalyticsViewProps) {
  if (isLoading) {
    return <div>Loading users analytics...</div>;
  }

  if (isError) {
    return <div>Failed to load users analytics</div>;
  }

  if (!data) {
    return null;
  }

  return (
    <div className="mt-8 bg-white rounded-lg">
      <UserAction />
      <UserTable />
    </div>
  );
}
