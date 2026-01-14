import { Card, CardContent } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string
  description?: string
  icon: LucideIcon
  trend?: {
    value: string
    positive: boolean
  }
  variant?: "default" | "primary" | "secondary"
}

export function StatsCard({ title, value, description, icon: Icon, trend, variant = "default" }: StatsCardProps) {
  const bgClass =
    variant === "primary"
      ? "bg-primary text-primary-foreground"
      : variant === "secondary"
        ? "bg-secondary text-secondary-foreground"
        : "bg-card"

  const iconBgClass =
    variant === "default" ? "bg-primary/10" : variant === "primary" ? "bg-dark-foreground/10" : "bg-dark/10"

  const iconColorClass =
    variant === "default" ? "text-primary" : variant === "primary" ? "text-dark-foreground" : "text-dark"

  return (
    <Card className={`${bgClass} border-border`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-sm font-medium ${variant === "default" ? "text-muted-foreground" : "opacity-80"}`}>
              {title}
            </p>
            <p className="text-3xl font-bold mt-1">{value}</p>
            {description && (
              <p className={`text-sm mt-1 ${variant === "default" ? "text-muted-foreground" : "opacity-70"}`}>
                {description}
              </p>
            )}
            {trend && (
              <p className={`text-sm mt-1 ${trend.positive ? "text-green-500" : "text-red-500"}`}>
                {trend.positive ? "+" : ""}
                {trend.value}
              </p>
            )}
          </div>
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${iconBgClass}`}>
            <Icon className={`h-6 w-6 ${iconColorClass}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
