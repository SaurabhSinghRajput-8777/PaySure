import type React from "react"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Calendar, DollarSign, User, CheckCircle2, Clock, AlertCircle } from "lucide-react"
import Link from "next/link"
import { PaySureAIChat } from "@/components/chat/paysure-ai-chat"

// Mock project data
const project = {
  id: "1",
  title: "E-commerce Website Redesign",
  client: {
    name: "TechCorp Inc.",
    email: "contact@techcorp.com",
  },
  description:
    "Complete redesign of the e-commerce platform including new UI/UX, responsive design, and improved checkout flow.",
  totalAmount: 5000,
  paidAmount: 1500,
  status: "active",
  createdAt: "Jan 10, 2026",
  dueDate: "Feb 15, 2026",
  milestones: [
    {
      id: "1",
      title: "Design Mockups",
      description: "Create wireframes and high-fidelity mockups for all pages",
      amount: 1500,
      dueDate: "Jan 20, 2026",
      status: "approved",
    },
    {
      id: "2",
      title: "Frontend Development",
      description: "Implement responsive frontend using React and Tailwind CSS",
      amount: 2000,
      dueDate: "Feb 5, 2026",
      status: "in-progress",
    },
    {
      id: "3",
      title: "Backend Integration",
      description: "Connect frontend to backend APIs and payment gateway",
      amount: 1500,
      dueDate: "Feb 15, 2026",
      status: "pending",
    },
  ],
}

export default function ProjectDetailPage() {
  const completedMilestones = project.milestones.filter((m) => m.status === "approved").length
  const progress = (completedMilestones / project.milestones.length) * 100

  const statusColors: Record<string, string> = {
    approved: "bg-green-500/10 text-green-600 border-green-500/20",
    "in-progress": "bg-primary/10 text-primary border-primary/20",
    pending: "bg-muted text-muted-foreground border-border",
    completed: "bg-green-500/10 text-green-600 border-green-500/20",
    disputed: "bg-red-500/10 text-red-600 border-red-500/20",
  }

  const statusIcons: Record<string, React.ReactNode> = {
    approved: <CheckCircle2 className="h-5 w-5 text-green-500" />,
    "in-progress": <Clock className="h-5 w-5 text-primary" />,
    pending: <Clock className="h-5 w-5 text-muted-foreground" />,
    disputed: <AlertCircle className="h-5 w-5 text-red-500" />,
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="freelancer" userName="John Doe" />

      <main className="container mx-auto px-6 py-8">
        {/* Back Button */}
        <Link href="/freelancer/projects">
          <Button variant="ghost" className="mb-6 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Projects
          </Button>
        </Link>

        {/* Project Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-foreground">{project.title}</h1>
              <Badge variant="outline" className={statusColors[project.status]}>
                {project.status}
              </Badge>
            </div>
            <p className="text-muted-foreground mt-2 max-w-2xl">{project.description}</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="border-border bg-transparent">
              Message Client
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Submit Work</Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Card */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Project Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    {completedMilestones} of {project.milestones.length} milestones completed
                  </span>
                  <span className="text-sm font-medium text-foreground">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-3" />
              </CardContent>
            </Card>

            {/* Milestones */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Milestones</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {project.milestones.map((milestone, index) => (
                  <div
                    key={milestone.id}
                    className={`p-4 border rounded-lg ${
                      milestone.status === "in-progress" ? "border-primary bg-primary/5" : "border-border"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">{statusIcons[milestone.status]}</div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm text-muted-foreground">Milestone {index + 1}</span>
                            <Badge variant="outline" className={statusColors[milestone.status]}>
                              {milestone.status}
                            </Badge>
                          </div>
                          <h3 className="font-medium text-foreground mt-1">{milestone.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">{milestone.description}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3" />${milestone.amount.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {milestone.dueDate}
                            </span>
                          </div>
                        </div>
                      </div>
                      {milestone.status === "in-progress" && (
                        <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                          Mark Complete
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Payment Summary */}
            <Card className="bg-primary text-primary-foreground border-0">
              <CardContent className="p-6">
                <h3 className="font-medium opacity-80 mb-4">Payment Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="opacity-80">Total Amount</span>
                    <span className="font-semibold">${project.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-80">Received</span>
                    <span className="font-semibold text-green-300">${project.paidAmount.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-primary-foreground/20 pt-3 flex justify-between">
                    <span className="opacity-80">In Escrow</span>
                    <span className="font-semibold">
                      ${(project.totalAmount - project.paidAmount).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Client Info */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Client</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                    <User className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{project.client.name}</p>
                    <p className="text-sm text-muted-foreground">{project.client.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project Details */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Created</span>
                  <span className="text-foreground">{project.createdAt}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Due Date</span>
                  <span className="text-foreground">{project.dueDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Milestones</span>
                  <span className="text-foreground">{project.milestones.length}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <PaySureAIChat projectId={project.id} milestones={project.milestones} userType="freelancer" />
    </div>
  )
}
