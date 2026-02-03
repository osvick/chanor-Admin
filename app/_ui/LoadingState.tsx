export default function LoadingState({
  message = "Loading...",
}: {
  message?: string;
}) {
  return (
    <div className="py-12 text-center text-gray-500">
      {message}
    </div>
  );
}
