import { DashboardHeader } from "@/components/layout/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ProjectCard } from "@/components/dashboard/project-card"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { Button } from "@/components/ui/button"
import { DollarSign, Briefcase, Clock, CheckCircle2, Plus } from "lucide-react"
import Link from "next/link"

const mockProjects = [
  {
    id: "1",
    title: "E-commerce Website Redesign",
    client: "John Doe",
    totalAmount: 5000,
    dueDate: "Feb 15, 2026",
    status: "active" as const,
    milestones: [
      { id: "1", title: "Design Mockups", amount: 1500, status: "approved" as const },
      { id: "2", title: "Frontend Development", amount: 2000, status: "in-progress" as const },
      { id: "3", title: "Backend Integration", amount: 1500, status: "pending" as const },
    ],
  },
  {
    id: "2",
    title: "Mobile App UI Design",
    client: "Sarah Smith",
    totalAmount: 3000,
    dueDate: "Feb 28, 2026",
    status: "pending" as const,
    milestones: [
      { id: "1", title: "Wireframes", amount: 800, status: "pending" as const },
      { id: "2", title: "UI Design", amount: 1200, status: "pending" as const },
      { id: "3", title: "Prototype", amount: 1000, status: "pending" as const },
    ],
  },
]

const mockActivities = [
  {
    id: "1",
    type: "milestone_completed" as const,
    title: "Milestone Submitted",
    description: "Frontend Development submitted for review",
    timestamp: "1h ago",
  },
  {
    id: "2",
    type: "payment_received" as const,
    title: "Payment Released",
    description: "$1,500 released for Design Mockups",
    timestamp: "3h ago",
  },
  {
    id: "3",
    type: "invoice_created" as const,
    title: "New Invoice Received",
    description: "Invoice from Sarah for Mobile App project",
    timestamp: "1d ago",
  },
]

export const metadata = {
  title: "Client Dashboard - PaySure",
  description: "Manage your projects and payments to freelancers",
}

export default function ClientDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="client" userName="TechCorp" />

      <main className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Welcome back, TechCorp!</h1>
            <p className="text-muted-foreground">Manage your projects and freelancer payments</p>
          </div>
          <Link href="/client/projects/new">
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              <Plus className="h-4 w-4 mr-2" />
              Start New Project
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total in Escrow"
            value="$18,500"
            description="Across all projects"
            icon={DollarSign}
            variant="secondary"
          />
          <StatsCard
            title="Pending Approval"
            value="3"
            description="Milestones to review"
            icon={Clock}
            trend={{ value: "2 new", positive: false }}
          />
          <StatsCard title="Active Projects" value="5" description="With 3 freelancers" icon={Briefcase} />
          <StatsCard
            title="Completed"
            value="8"
            description="Projects this year"
            icon={CheckCircle2}
            variant="primary"
          />
        </div>

        {/* Projects and Activity */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Projects Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">Your Projects</h2>
              <Link href="/client/projects">
                <Button variant="ghost" className="text-secondary hover:text-secondary/80">
                  View All
                </Button>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {mockProjects.map((project) => (
                <ProjectCard key={project.id} {...project} userType="client" />
              ))}
            </div>
          </div>

          {/* Activity Section */}
          <div className="lg:col-span-1">
            <RecentActivity activities={mockActivities} />
          </div>
        </div>
      </main>
    </div>
  )
}
