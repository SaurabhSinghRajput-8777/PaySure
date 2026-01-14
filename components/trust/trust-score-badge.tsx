"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Shield, Clock, CheckCircle, TrendingUp, Award } from "lucide-react"

interface TrustScoreBadgeProps {
  type: "freelancer" | "client"
  score: number
  onTimeRate?: number
  completionRate?: number
  paymentReliability?: number
  totalProjects: number
  verifiedSince: string
  compact?: boolean
}

export function TrustScoreBadge({
  type,
  score,
  onTimeRate = 0,
  completionRate = 0,
  paymentReliability = 0,
  totalProjects,
  verifiedSince,
  compact = false,
}: TrustScoreBadgeProps) {
  const getTier = (score: number) => {
    if (score >= 95) return { name: "Platinum", color: "bg-gradient-to-r from-[#1d546d] to-[#5f9598]" }
    if (score >= 85) return { name: "Gold", color: "bg-gradient-to-r from-amber-500 to-yellow-400" }
    if (score >= 70) return { name: "Silver", color: "bg-gradient-to-r from-gray-400 to-gray-300" }
    return { name: "Bronze", color: "bg-gradient-to-r from-amber-700 to-amber-600" }
  }

  const tier = getTier(score)

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div className={`p-1.5 rounded-full ${tier.color}`}>
          <Shield className="h-4 w-4 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-foreground">{score}%</span>
          <span className="text-xs text-muted-foreground">
            {tier.name} {type === "freelancer" ? "Deliverer" : "Payer"}
          </span>
        </div>
      </div>
    )
  }

  return (
    <Card className="border-2 border-[#1d546d]/20 overflow-hidden">
      <div className={`${tier.color} p-4 text-white`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-full">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm opacity-90">PaySure Verified</p>
              <h3 className="text-xl font-bold">{type === "freelancer" ? "Delivery Score" : "Payment Reliability"}</h3>
            </div>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold">{score}%</p>
            <Badge variant="secondary" className="bg-white/20 text-white border-0">
              {tier.name} Tier
            </Badge>
          </div>
        </div>
      </div>
      <CardContent className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {type === "freelancer" ? (
            <>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>On-Time Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={onTimeRate} className="h-2 flex-1" />
                  <span className="text-sm font-semibold">{onTimeRate}%</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4" />
                  <span>Completion Rate</span>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={completionRate} className="h-2 flex-1" />
                  <span className="text-sm font-semibold">{completionRate}%</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <TrendingUp className="h-4 w-4" />
                  <span>Payment Speed</span>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={paymentReliability} className="h-2 flex-1" />
                  <span className="text-sm font-semibold">{paymentReliability}%</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4" />
                  <span>Approval Rate</span>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={completionRate} className="h-2 flex-1" />
                  <span className="text-sm font-semibold">{completionRate}%</span>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Award className="h-4 w-4" />
            <span>{totalProjects} projects completed</span>
          </div>
          <span className="text-xs text-muted-foreground">Verified since {verifiedSince}</span>
        </div>
      </CardContent>
    </Card>
  )
}
