import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckCheck, Trash2 } from "lucide-react";
import { useState } from "react";

const initialNotifications = [
  {
    id: 1,
    title: "Speeding Violation Alert",
    description: "Vehicle exceeded speed limit on Baghdad Highway",
    time: "5 minutes ago",
    read: false,
    type: "violation",
  },
  {
    id: 2,
    title: "License Expiring Soon",
    description: "Your driver's license will expire in 30 days",
    time: "1 hour ago",
    read: false,
    type: "reminder",
  },
  {
    id: 3,
    title: "Fine Payment Received",
    description: "Payment for violation #12345 has been processed",
    time: "3 hours ago",
    read: true,
    type: "payment",
  },
  {
    id: 4,
    title: "Traffic Alert",
    description: "Heavy traffic reported on Al-Rasheed Street",
    time: "1 day ago",
    read: true,
    type: "alert",
  },
  {
    id: 5,
    title: "Checkpoint Notice",
    description: "Routine inspection at Karbala checkpoint",
    time: "2 days ago",
    read: true,
    type: "notice",
  },
];

const Notifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const toggleRead = (id: number) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground mt-2">
            {unreadCount} إشعارات غير مقروءة
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            <CheckCheck className="mr-2 h-4 w-4" />
            Mark all as read
          </Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Notifications</CardTitle>
              <CardDescription>
                {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}` : "No unread notifications"}
              </CardDescription>
            </div>
            <Bell className="h-5 w-5 text-muted-foreground" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {notifications.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                <Bell className="mx-auto h-12 w-12 opacity-20" />
                <p className="mt-2">No notifications</p>
                <p className="text-sm">لا توجد إشعارات جديدة</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`group flex gap-4 rounded-lg border p-4 transition-colors ${
                    !notification.read ? "bg-accent/50 border-primary/20" : "hover:bg-accent"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      !notification.read ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                  >
                    <Bell className="h-5 w-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold">{notification.title}</h3>
                      {!notification.read && <Badge variant="default">New</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {notification.description}
                    </p>
                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                  </div>
                  <div className="flex flex-col gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => toggleRead(notification.id)}
                    >
                      <CheckCheck className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive"
                      onClick={() => deleteNotification(notification.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Notifications;
