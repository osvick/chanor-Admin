export default function ErrorState({
  message = "Something went wrong",
}: {
  message?: string;
}) {
  return (
    <div className="py-12 text-center text-red-500">
      {message}
    </div>
  );
}
