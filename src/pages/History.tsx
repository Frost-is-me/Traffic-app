import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle2, XCircle, AlertCircle } from "lucide-react";

const historyItems = [
  {
    id: 1,
    title: "System Update Completed",
    description: "Version 2.5.0 has been successfully installed",
    time: "2 hours ago",
    status: "success",
    icon: CheckCircle2,
  },
  {
    id: 2,
    title: "Profile Settings Changed",
    description: "You updated your notification preferences",
    time: "5 hours ago",
    status: "info",
    icon: AlertCircle,
  },
  {
    id: 3,
    title: "Failed Login Attempt",
    description: "Unsuccessful login from unknown device",
    time: "1 day ago",
    status: "error",
    icon: XCircle,
  },
  {
    id: 4,
    title: "New Feature Unlocked",
    description: "You can now access advanced analytics",
    time: "2 days ago",
    status: "success",
    icon: CheckCircle2,
  },
  {
    id: 5,
    title: "Password Changed",
    description: "Your account password was updated successfully",
    time: "3 days ago",
    status: "success",
    icon: CheckCircle2,
  },
  {
    id: 6,
    title: "Maintenance Scheduled",
    description: "System maintenance planned for next week",
    time: "4 days ago",
    status: "info",
    icon: AlertCircle,
  },
];

const statusColors = {
  success: "bg-green-500/10 text-green-500 border-green-500/20",
  error: "bg-red-500/10 text-red-500 border-red-500/20",
  info: "bg-blue-500/10 text-blue-500 border-blue-500/20",
};

const History = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">History</h1>
        <p className="text-muted-foreground mt-2">
          View your activity timeline and past events.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity Timeline</CardTitle>
          <CardDescription>All your recent activities and system events</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {historyItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="relative flex gap-4 rounded-lg border p-4 transition-colors hover:bg-accent"
                >
                  {index !== historyItems.length - 1 && (
                    <div className="absolute left-8 top-16 h-full w-px bg-border" />
                  )}
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                      statusColors[item.status as keyof typeof statusColors]
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold">{item.title}</h3>
                      <Badge variant="outline" className="shrink-0">
                        {item.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{item.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default History;
