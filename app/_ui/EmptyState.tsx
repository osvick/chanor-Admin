export default function EmptyState({
  message = "No data available",
}: {
  message?: string;
  title?: string;
}) {
  return (
    <div className="py-12 text-center text-gray-500">
      {message}
    </div>
  );
}
