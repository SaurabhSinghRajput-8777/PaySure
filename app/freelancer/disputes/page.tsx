import type React from "react"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Clock, CheckCircle2, XCircle, MessageSquare, Plus } from "lucide-react"
import Link from "next/link"

const mockDisputes = [
  {
    id: "DSP-001",
    projectTitle: "Marketing Website",
    client: "BigCo Ltd.",
    category: "Payment Issue",
    status: "in-review",
    createdAt: "Jan 10, 2026",
    lastUpdate: "Jan 12, 2026",
    amount: 2000,
  },
  {
    id: "DSP-002",
    projectTitle: "App Dashboard",
    client: "StartupABC",
    category: "Scope Disagreement",
    status: "resolved",
    createdAt: "Dec 20, 2025",
    lastUpdate: "Jan 5, 2026",
    amount: 1500,
    resolution: "Partial refund agreed",
  },
]

const statusConfig: Record<string, { color: string; icon: React.ReactNode; label: string }> = {
  "in-review": {
    color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    icon: <Clock className="h-4 w-4" />,
    label: "In Review",
  },
  resolved: {
    color: "bg-green-500/10 text-green-600 border-green-500/20",
    icon: <CheckCircle2 className="h-4 w-4" />,
    label: "Resolved",
  },
  escalated: {
    color: "bg-red-500/10 text-red-600 border-red-500/20",
    icon: <AlertTriangle className="h-4 w-4" />,
    label: "Escalated",
  },
  closed: {
    color: "bg-muted text-muted-foreground border-border",
    icon: <XCircle className="h-4 w-4" />,
    label: "Closed",
  },
}

export const metadata = {
  title: "Disputes - PaySure",
  description: "Manage and track your disputes",
}

export default function DisputesPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="freelancer" userName="John Doe" />

      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Disputes</h1>
            <p className="text-muted-foreground">Manage and track dispute resolutions</p>
          </div>
          <Link href="/freelancer/disputes/new">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" />
              Open Dispute
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">In Review</p>
                <p className="text-xl font-bold text-foreground">1</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Resolved</p>
                <p className="text-xl font-bold text-foreground">1</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Escalated</p>
                <p className="text-xl font-bold text-foreground">0</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-xl font-bold text-foreground">{mockDisputes.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Disputes List */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg text-foreground">All Disputes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockDisputes.map((dispute) => {
                const status = statusConfig[dispute.status]
                return (
                  <div
                    key={dispute.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                        <AlertTriangle className="h-5 w-5 text-red-500" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-medium text-foreground">{dispute.projectTitle}</h3>
                          <Badge variant="outline" className={status.color}>
                            {status.icon}
                            <span className="ml-1">{status.label}</span>
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {dispute.client} • {dispute.category} • {dispute.id}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Opened: {dispute.createdAt} • Last update: {dispute.lastUpdate}
                        </p>
                        {dispute.resolution && (
                          <p className="text-sm text-green-600 mt-1">Resolution: {dispute.resolution}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-semibold text-foreground">${dispute.amount.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Amount in dispute</p>
                      </div>
                      <Link href={`/freelancer/disputes/${dispute.id}`}>
                        <Button variant="outline" size="sm" className="border-border bg-transparent">
                          View
                        </Button>
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
