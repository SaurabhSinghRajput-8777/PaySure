"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Clock,
  CheckCircle,
  DollarSign,
  Star,
  MessageSquare,
  Shield,
} from "lucide-react"

interface ScoreBreakdownProps {
  type: "freelancer" | "client"
  metrics: {
    name: string
    score: number
    weight: number
    trend: "up" | "down" | "stable"
    description: string
  }[]
}

export function ScoreBreakdown({ type, metrics }: ScoreBreakdownProps) {
  const getIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case "on-time delivery":
      case "payment speed":
        return Clock
      case "completion rate":
      case "approval rate":
        return CheckCircle
      case "dispute rate":
        return Shield
      case "communication":
        return MessageSquare
      case "budget accuracy":
        return DollarSign
      default:
        return Star
    }
  }

  const getTrendIcon = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Score Breakdown</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {metrics.map((metric, index) => {
          const Icon = getIcon(metric.name)
          return (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium text-sm">{metric.name}</span>
                  <span className="text-xs text-muted-foreground">({metric.weight}% weight)</span>
                </div>
                <div className="flex items-center gap-2">
                  {getTrendIcon(metric.trend)}
                  <span className="font-semibold">{metric.score}%</span>
                </div>
              </div>
              <Progress value={metric.score} className="h-2" />
              <p className="text-xs text-muted-foreground">{metric.description}</p>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
