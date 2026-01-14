"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  ArrowLeft,
  GitBranch,
  DollarSign,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  Users,
  Building2,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"
import { PaySureAIChat } from "@/components/chat/paysure-ai-chat"

const mockProject = {
  id: "1",
  title: "Enterprise SaaS Platform",
  client: "TechCorp Inc.",
  description:
    "Full-stack development of an enterprise SaaS platform with user management, analytics dashboard, and API integrations.",
  totalAmount: 25000,
  agencyShare: 15000,
  agencyPercentage: 60,
  subcontractorShare: 10000,
  status: "active",
  startDate: "Jan 5, 2026",
  dueDate: "Mar 15, 2026",
  milestones: [
    {
      id: "1",
      title: "Project Setup & Architecture",
      amount: 5000,
      agencyAmount: 3000,
      status: "approved",
      splits: [{ name: "Mike Johnson", role: "Backend Architecture", amount: 2000, status: "paid" }],
    },
    {
      id: "2",
      title: "Frontend Development",
      amount: 10000,
      agencyAmount: 6000,
      status: "in-progress",
      splits: [{ name: "Sarah Chen", role: "React Development", amount: 4000, status: "in-progress" }],
    },
    {
      id: "3",
      title: "Backend API & Integration",
      amount: 7000,
      agencyAmount: 4200,
      status: "pending",
      splits: [{ name: "Mike Johnson", role: "API Development", amount: 2800, status: "pending" }],
    },
    {
      id: "4",
      title: "Testing & Launch",
      amount: 3000,
      agencyAmount: 1800,
      status: "pending",
      splits: [{ name: "Sarah Chen", role: "QA & Testing", amount: 1200, status: "pending" }],
    },
  ],
}

const availableSubcontractors = [
  { id: "1", name: "Sarah Chen", specialty: "Frontend Dev" },
  { id: "2", name: "Mike Johnson", specialty: "Backend Dev" },
  { id: "3", name: "Emily Davis", specialty: "UI Designer" },
  { id: "4", name: "Alex Rivera", specialty: "Mobile Dev" },
]

export default function AgencyProjectDetailPage() {
  const [isAddSplitOpen, setIsAddSplitOpen] = useState(false)
  const [selectedMilestone, setSelectedMilestone] = useState<string | null>(null)
  const [splitAmount, setSplitAmount] = useState(1000)
  const [selectedSubcontractor, setSelectedSubcontractor] = useState("")

  const completedAmount = mockProject.milestones
    .filter((m) => m.status === "approved")
    .reduce((sum, m) => sum + m.amount, 0)

  const progressPercentage = (completedAmount / mockProject.totalAmount) * 100

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
      case "paid":
        return "bg-green-500/10 text-green-600 border-green-500"
      case "in-progress":
        return "bg-secondary/10 text-secondary border-secondary"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
      case "paid":
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case "in-progress":
        return <Clock className="h-4 w-4 text-secondary" />
      default:
        return <AlertCircle className="h-4 w-4 text-muted-foreground" />
    }
  }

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
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-foreground">{mockProject.title}</h1>
              <Badge variant="outline" className={getStatusColor(mockProject.status)}>
                {mockProject.status}
              </Badge>
            </div>
            <p className="text-muted-foreground mb-2">{mockProject.description}</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Building2 className="h-4 w-4" />
                {mockProject.client}
              </span>
              <span>Due: {mockProject.dueDate}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Users className="mr-2 h-4 w-4" />
              Add Subcontractor
            </Button>
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              <GitBranch className="mr-2 h-4 w-4" />
              Release Payment
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Split Overview */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Cascading Payment Structure</CardTitle>
                <CardDescription>How funds will be distributed when client approves</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Visual Split */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Project Value</span>
                    <span className="text-2xl font-bold text-foreground">
                      ${mockProject.totalAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-6 rounded-full bg-muted flex overflow-hidden">
                    <div
                      className="bg-primary h-full flex items-center justify-center text-xs font-medium text-primary-foreground"
                      style={{ width: `${mockProject.agencyPercentage}%` }}
                    >
                      {mockProject.agencyPercentage}%
                    </div>
                    <div
                      className="bg-secondary h-full flex items-center justify-center text-xs font-medium text-secondary-foreground"
                      style={{ width: `${100 - mockProject.agencyPercentage}%` }}
                    >
                      {100 - mockProject.agencyPercentage}%
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-primary" />
                      <span className="text-sm">
                        <span className="text-muted-foreground">Agency: </span>
                        <span className="font-semibold text-foreground">
                          ${mockProject.agencyShare.toLocaleString()}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-secondary" />
                      <span className="text-sm">
                        <span className="text-muted-foreground">Subcontractors: </span>
                        <span className="font-semibold text-foreground">
                          ${mockProject.subcontractorShare.toLocaleString()}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Waterfall Diagram */}
                <div className="border border-border rounded-lg p-4 bg-muted/30">
                  <p className="text-sm font-medium text-foreground mb-4">Payment Waterfall Flow</p>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center mb-2">
                        <DollarSign className="h-6 w-6 text-green-600" />
                      </div>
                      <span className="text-xs text-muted-foreground">Client Escrow</span>
                      <span className="text-sm font-semibold">$25,000</span>
                    </div>
                    <ArrowRight className="h-6 w-6 text-muted-foreground" />
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mb-2">
                        <Building2 className="h-6 w-6 text-primary" />
                      </div>
                      <span className="text-xs text-muted-foreground">Agency</span>
                      <span className="text-sm font-semibold">$15,000</span>
                    </div>
                    <ArrowRight className="h-6 w-6 text-muted-foreground" />
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-full bg-secondary/10 border-2 border-secondary flex items-center justify-center mb-2">
                        <Users className="h-6 w-6 text-secondary" />
                      </div>
                      <span className="text-xs text-muted-foreground">Subcontractors</span>
                      <span className="text-sm font-semibold">$10,000</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Milestones with Splits */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Milestones & Subcontractor Splits</CardTitle>
                <CardDescription>Configure payment distribution per milestone</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockProject.milestones.map((milestone, idx) => (
                  <div key={milestone.id} className="border border-border rounded-lg overflow-hidden">
                    {/* Milestone Header */}
                    <div className="p-4 bg-muted/30 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                          {idx + 1}
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">{milestone.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            Total: ${milestone.amount.toLocaleString()} | Agency: $
                            {milestone.agencyAmount.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={getStatusColor(milestone.status)}>
                          {milestone.status}
                        </Badge>
                        {getStatusIcon(milestone.status)}
                      </div>
                    </div>

                    {/* Subcontractor Splits */}
                    <div className="p-4 space-y-3">
                      {milestone.splits.map((split, splitIdx) => (
                        <div
                          key={splitIdx}
                          className="flex items-center justify-between bg-background border border-border rounded-lg p-3"
                        >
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
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-foreground">${split.amount.toLocaleString()}</span>
                            <Badge variant="outline" className={getStatusColor(split.status)}>
                              {split.status}
                            </Badge>
                          </div>
                        </div>
                      ))}

                      {/* Add Split Button */}
                      <Dialog
                        open={isAddSplitOpen && selectedMilestone === milestone.id}
                        onOpenChange={(open) => {
                          setIsAddSplitOpen(open)
                          if (open) setSelectedMilestone(milestone.id)
                        }}
                      >
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="w-full border-dashed bg-transparent">
                            <Plus className="mr-2 h-4 w-4" />
                            Add Subcontractor Split
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Add Subcontractor Split</DialogTitle>
                            <DialogDescription>Assign a portion of this milestone to a subcontractor</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="space-y-2">
                              <Label>Subcontractor</Label>
                              <Select value={selectedSubcontractor} onValueChange={setSelectedSubcontractor}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select subcontractor" />
                                </SelectTrigger>
                                <SelectContent>
                                  {availableSubcontractors.map((sub) => (
                                    <SelectItem key={sub.id} value={sub.id}>
                                      {sub.name} - {sub.specialty}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label>Role/Task Description</Label>
                              <Input placeholder="e.g., Frontend Development" />
                            </div>
                            <div className="space-y-2">
                              <Label>Amount: ${splitAmount.toLocaleString()}</Label>
                              <Slider
                                value={[splitAmount]}
                                onValueChange={(v) => setSplitAmount(v[0])}
                                max={milestone.amount - milestone.agencyAmount}
                                step={100}
                              />
                              <p className="text-xs text-muted-foreground">
                                Available: $
                                {(
                                  milestone.amount -
                                  milestone.agencyAmount -
                                  milestone.splits.reduce((s, sp) => s + sp.amount, 0)
                                ).toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setIsAddSplitOpen(false)}>
                              Cancel
                            </Button>
                            <Button className="bg-primary hover:bg-primary/90" onClick={() => setIsAddSplitOpen(false)}>
                              Add Split
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Project Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Completion</span>
                    <span className="font-medium text-foreground">{progressPercentage.toFixed(0)}%</span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground">Released</p>
                    <p className="font-semibold text-green-600">${completedAmount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Remaining</p>
                    <p className="font-semibold text-foreground">
                      ${(mockProject.totalAmount - completedAmount).toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Release */}
            <Card className="border-border bg-secondary/5">
              <CardHeader>
                <CardTitle className="text-foreground">Release Payment</CardTitle>
                <CardDescription>Trigger cascading payment to subcontractors</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  When you release an approved milestone, funds are automatically split:
                </p>
                <ul className="text-sm space-y-2 mb-4">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>Agency receives their share instantly</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>Subcontractors get paid automatically</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>Full audit trail maintained</span>
                  </li>
                </ul>
                <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                  <GitBranch className="mr-2 h-4 w-4" />
                  Release Milestone 1
                </Button>
              </CardContent>
            </Card>

            {/* Team on Project */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Project Team</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "Sarah Chen", role: "Frontend Dev", amount: 5200 },
                  { name: "Mike Johnson", role: "Backend Dev", amount: 4800 },
                ].map((member, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                          {member.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-foreground">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.role}</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-foreground">${member.amount.toLocaleString()}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* PaySure AI Chat */}
      <PaySureAIChat
        projectId={mockProject.id}
        milestones={mockProject.milestones.map((m) => ({ title: m.title, description: m.title }))}
      />
    </div>
  )
}
