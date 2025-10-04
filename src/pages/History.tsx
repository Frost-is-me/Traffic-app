import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle2, AlertCircle, Car } from "lucide-react";

const historyItems = [
  {
    id: 1,
    title: "Speeding Violation Resolved",
    description: "Vehicle exceeded 120 km/h on Baghdad Highway",
    time: "2 hours ago",
    status: "resolved",
    icon: CheckCircle2,
  },
  {
    id: 2,
    title: "Red Light Violation",
    description: "Traffic light violation at Basra intersection",
    time: "5 hours ago",
    status: "pending",
    icon: AlertCircle,
  },
  {
    id: 3,
    title: "Vehicle Registration",
    description: "New vehicle registered in Erbil district",
    time: "1 day ago",
    status: "completed",
    icon: Car,
  },
  {
    id: 4,
    title: "Illegal Parking Fine",
    description: "Parking violation on Al-Rasheed Street, Mosul",
    time: "2 days ago",
    status: "resolved",
    icon: CheckCircle2,
  },
  {
    id: 5,
    title: "License Renewal",
    description: "Driver license renewed in Najaf office",
    time: "3 days ago",
    status: "completed",
    icon: Car,
  },
  {
    id: 6,
    title: "Traffic Checkpoint",
    description: "Routine inspection at Karbala checkpoint",
    time: "4 days ago",
    status: "completed",
    icon: CheckCircle2,
  },
];

const statusColors = {
  resolved: "bg-primary/10 text-primary border-primary/20",
  completed: "bg-primary/10 text-primary border-primary/20",
  pending: "bg-accent/10 text-accent border-accent/20",
};

const History = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">History</h1>
        <p className="text-muted-foreground mt-2">
          سجل النشاطات والمخالفات المرورية
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity Timeline</CardTitle>
          <CardDescription>All traffic violations and activities</CardDescription>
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
