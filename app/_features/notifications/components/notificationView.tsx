// app/_features/notifications/components/NotificationView.tsx
"use client";

import { useNotifications } from "@/lib/hooks/useNotification";
import LoadingState from "@/app/_ui/LoadingState";
import EmptyState from "@/app/_ui/EmptyState";

export default function NotificationView() {
  const { data, isLoading, isError } = useNotifications(1);

  if (isLoading) return <LoadingState message="Checking for updates..." />;
  
  if (isError) return (
    <div className="p-4 bg-red-50 text-red-600 rounded-lg">
      Unable to load notifications at this time.
    </div>
  );

  // ✅ Since data.notifications is [], this will trigger the EmptyState
  const hasNotifications = data?.notifications && data.notifications.length > 0;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Notifications</h1>
      
      {!hasNotifications ? (
        <EmptyState 
          title="No notifications yet"
          message="When you receive alerts or updates, they will appear here." 
        />
      ) : (
        <div className="space-y-3">
          {data.notifications.map((n) => (
            <div key={n.id} className="p-4 border rounded-lg bg-white shadow-sm">
              <p className="font-semibold">{n.title}</p>
              <p className="text-sm text-gray-600">{n.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}