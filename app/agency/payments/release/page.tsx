"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, GitBranch, DollarSign, ArrowRight, Building2, Users, AlertTriangle } from "lucide-react"
import Link from "next/link"

const pendingReleases = [
  {
    id: "1",
    project: "Enterprise SaaS Platform",
    client: "TechCorp Inc.",
    milestone: "Project Setup & Architecture",
    totalAmount: 5000,
    agencyAmount: 3000,
    status: "approved",
    splits: [{ name: "Mike Johnson", role: "Backend Architecture", amount: 2000 }],
  },
  {
    id: "2",
    project: "Mobile App Development",
    client: "StartupXYZ",
    milestone: "UI Design Phase",
    totalAmount: 3000,
    agencyAmount: 1800,
    status: "approved",
    splits: [{ name: "Emily Davis", role: "UI/UX Design", amount: 1200 }],
  },
]

export default function ReleasePaymentsPage() {
  const [selectedReleases, setSelectedReleases] = useState<string[]>([])

  const toggleRelease = (id: string) => {
    setSelectedReleases((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]))
  }

  const selectedTotal = pendingReleases
    .filter((r) => selectedReleases.includes(r.id))
    .reduce((sum, r) => sum + r.totalAmount, 0)

  const selectedAgencyTotal = pendingReleases
    .filter((r) => selectedReleases.includes(r.id))
    .reduce((sum, r) => sum + r.agencyAmount, 0)

  const selectedSubTotal = selectedTotal - selectedAgencyTotal

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="agency" userName="Digital Agency Pro" />

      <main className="container mx-auto px-6 py-8">
        {/* Back Button */}
        <Link
          href="/agency/dashboard"
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Release Cascading Payments</h1>
          <p className="text-muted-foreground">Select approved milestones to trigger automatic payment splits</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Pending Releases */}
          <div className="lg:col-span-2 space-y-4">
            {pendingReleases.map((release) => (
              <Card
                key={release.id}
                className={`border-border cursor-pointer transition-all ${
                  selectedReleases.includes(release.id) ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => toggleRelease(release.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Checkbox
                      checked={selectedReleases.includes(release.id)}
                      onCheckedChange={() => toggleRelease(release.id)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-foreground">{release.project}</h3>
                          <p className="text-sm text-muted-foreground">{release.client}</p>
                          <Badge variant="outline" className="mt-2 bg-green-500/10 text-green-600 border-green-500">
                            {release.milestone}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-foreground">${release.totalAmount.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">Total Release</p>
                        </div>
                      </div>

                      {/* Split Preview */}
                      <div className="bg-muted/50 rounded-lg p-4">
                        <p className="text-sm font-medium text-foreground mb-3">Payment Split Preview</p>
                        <div className="space-y-3">
                          {/* Agency Split */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <Building2 className="h-4 w-4 text-primary" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-foreground">Your Agency</p>
                                <p className="text-xs text-muted-foreground">60% share</p>
                              </div>
                            </div>
                            <span className="font-semibold text-primary">${release.agencyAmount.toLocaleString()}</span>
                          </div>

                          {/* Subcontractor Splits */}
                          {release.splits.map((split, idx) => (
                            <div key={idx} className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                                    {split.name.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="text-sm font-medium text-foreground">{split.name}</p>
                                  <p className="text-xs text-muted-foreground">{split.role}</p>
                                </div>
                              </div>
                              <span className="font-semibold text-secondary">${split.amount.toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Release Summary */}
          <div className="space-y-6">
            <Card className="border-border sticky top-24">
              <CardHeader>
                <CardTitle className="text-foreground">Release Summary</CardTitle>
                <CardDescription>
                  {selectedReleases.length} milestone{selectedReleases.length !== 1 ? "s" : ""} selected
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {selectedReleases.length > 0 ? (
                  <>
                    {/* Waterfall Visual */}
                    <div className="flex items-center justify-between gap-2 py-4">
                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center mb-1">
                          <DollarSign className="h-5 w-5 text-green-600" />
                        </div>
                        <span className="text-xs text-muted-foreground">Escrow</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mb-1">
                          <Building2 className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-xs text-muted-foreground">Agency</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      <div className="flex flex-col items-center text-center">
                        <div className="w-12 h-12 rounded-full bg-secondary/10 border-2 border-secondary flex items-center justify-center mb-1">
                          <Users className="h-5 w-5 text-secondary" />
                        </div>
                        <span className="text-xs text-muted-foreground">Subs</span>
                      </div>
                    </div>

                    {/* Amounts */}
                    <div className="space-y-3 pt-4 border-t border-border">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Release</span>
                        <span className="font-semibold text-foreground">${selectedTotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">To Agency</span>
                        <span className="font-semibold text-primary">${selectedAgencyTotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">To Subcontractors</span>
                        <span className="font-semibold text-secondary">${selectedSubTotal.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Warning */}
                    <div className="flex items-start gap-2 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                      <p className="text-xs text-yellow-700">
                        This action is irreversible. Payments will be instantly distributed to all recipients.
                      </p>
                    </div>

                    <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                      <GitBranch className="mr-2 h-4 w-4" />
                      Release ${selectedTotal.toLocaleString()}
                    </Button>
                  </>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <GitBranch className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p>Select milestones to release</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
