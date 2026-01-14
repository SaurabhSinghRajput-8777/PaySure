import { DashboardHeader } from "@/components/layout/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ProjectCard } from "@/components/dashboard/project-card"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { Button } from "@/components/ui/button"
import { DollarSign, Briefcase, Clock, CheckCircle2, Plus } from "lucide-react"
import Link from "next/link"

// Mock data - would come from database
const mockProjects = [
  {
    id: "1",
    title: "E-commerce Website Redesign",
    client: "TechCorp Inc.",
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
    client: "StartupXYZ",
    totalAmount: 3000,
    dueDate: "Feb 28, 2026",
    status: "pending" as const,
    milestones: [
      { id: "1", title: "Wireframes", amount: 800, status: "pending" as const },
      { id: "2", title: "UI Design", amount: 1200, status: "pending" as const },
      { id: "3", title: "Prototype", amount: 1000, status: "pending" as const },
    ],
  },
  {
    id: "3",
    title: "Logo & Brand Identity",
    client: "LocalBiz",
    totalAmount: 1500,
    dueDate: "Jan 30, 2026",
    status: "completed" as const,
    milestones: [
      { id: "1", title: "Concepts", amount: 500, status: "approved" as const },
      { id: "2", title: "Refinements", amount: 500, status: "approved" as const },
      { id: "3", title: "Final Delivery", amount: 500, status: "approved" as const },
    ],
  },
]

const mockActivities = [
  {
    id: "1",
    type: "payment_received" as const,
    title: "Payment Received",
    description: "$1,500 for Design Mockups - E-commerce Website",
    timestamp: "2h ago",
  },
  {
    id: "2",
    type: "milestone_completed" as const,
    title: "Milestone Approved",
    description: "Client approved Design Mockups for E-commerce project",
    timestamp: "3h ago",
  },
  {
    id: "3",
    type: "invoice_created" as const,
    title: "Invoice Sent",
    description: "New invoice for Mobile App UI Design",
    timestamp: "1d ago",
  },
  {
    id: "4",
    type: "milestone_pending" as const,
    title: "Milestone Pending Review",
    description: "Frontend Development awaiting client approval",
    timestamp: "2d ago",
  },
]

export const metadata = {
  title: "Freelancer Dashboard - PaySure",
  description: "Manage your projects, invoices, and payments",
}

export default function FreelancerDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="freelancer" userName="John Doe" />

      <main className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Welcome back, John!</h1>
            <p className="text-muted-foreground">Here's an overview of your freelance business</p>
          </div>
          <Link href="/freelancer/invoices/new">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Available Balance"
            value="$8,250"
            description="Ready to withdraw"
            icon={DollarSign}
            variant="primary"
          />
          <StatsCard
            title="In Escrow"
            value="$12,500"
            description="Pending release"
            icon={Clock}
            trend={{ value: "15%", positive: true }}
          />
          <StatsCard title="Active Projects" value="4" description="2 pending approval" icon={Briefcase} />
          <StatsCard title="Completed" value="12" description="This month" icon={CheckCircle2} variant="secondary" />
        </div>

        {/* Projects and Activity */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Projects Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">Active Projects</h2>
              <Link href="/freelancer/projects">
                <Button variant="ghost" className="text-primary hover:text-primary/80">
                  View All
                </Button>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {mockProjects.slice(0, 4).map((project) => (
                <ProjectCard key={project.id} {...project} userType="freelancer" />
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
