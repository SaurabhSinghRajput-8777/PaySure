import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Clock, AlertCircle, DollarSign, FileText } from "lucide-react"

interface Activity {
  id: string
  type: "milestone_completed" | "payment_received" | "invoice_created" | "milestone_pending" | "dispute_opened"
  title: string
  description: string
  timestamp: string
}

interface RecentActivityProps {
  activities: Activity[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getIcon = (type: Activity["type"]) => {
    switch (type) {
      case "milestone_completed":
        return <CheckCircle2 className="h-5 w-5 text-green-500" />
      case "payment_received":
        return <DollarSign className="h-5 w-5 text-primary" />
      case "invoice_created":
        return <FileText className="h-5 w-5 text-secondary" />
      case "milestone_pending":
        return <Clock className="h-5 w-5 text-yellow-500" />
      case "dispute_opened":
        return <AlertCircle className="h-5 w-5 text-red-500" />
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <div className="mt-0.5">{getIcon(activity.type)}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{activity.title}</p>
                <p className="text-sm text-muted-foreground truncate">{activity.description}</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.timestamp}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
