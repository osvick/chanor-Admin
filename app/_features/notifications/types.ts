export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error" | "promotion";
  status: "read" | "unread";
  createdAt: string;
  // Optional: Metadata for clicking the notification
  link?: string; 
  metadata?: Record<string, any>;
}

export interface NotificationsResponse {
  notifications: Notification[];
  total: number;
  unreadCount: number;
  page: number;
}