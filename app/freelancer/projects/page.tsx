import { DashboardHeader } from "@/components/layout/dashboard-header"
import { ProjectCard } from "@/components/dashboard/project-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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

export const metadata = {
  title: "Projects - PaySure",
  description: "Manage your freelance projects",
}

export default function ProjectsPage() {
  const activeProjects = mockProjects.filter((p) => p.status === "active" || p.status === "pending")
  const completedProjects = mockProjects.filter((p) => p.status === "completed")

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="freelancer" userName="John Doe" />

      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Projects</h1>
          <p className="text-muted-foreground">Manage and track all your projects</p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="bg-muted">
            <TabsTrigger
              value="active"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Active ({activeProjects.length})
            </TabsTrigger>
            <TabsTrigger
              value="completed"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Completed ({completedProjects.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProjects.map((project) => (
                <ProjectCard key={project.id} {...project} userType="freelancer" />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedProjects.map((project) => (
                <ProjectCard key={project.id} {...project} userType="freelancer" />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
