import { DashboardHeader } from "@/components/layout/dashboard-header"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { DollarSign, Users, Briefcase, TrendingUp, ArrowRight, GitBranch, CheckCircle2, Clock } from "lucide-react"
import Link from "next/link"

const mockSubcontractors = [
  { id: "1", name: "Sarah Chen", specialty: "Frontend Dev", activeProjects: 2, pendingPayout: 2400 },
  { id: "2", name: "Mike Johnson", specialty: "Backend Dev", activeProjects: 1, pendingPayout: 1800 },
  { id: "3", name: "Emily Davis", specialty: "UI Designer", activeProjects: 3, pendingPayout: 3200 },
]

const mockCascadingProjects = [
  {
    id: "1",
    title: "Enterprise SaaS Platform",
    client: "TechCorp Inc.",
    totalAmount: 25000,
    agencyShare: 15000,
    subcontractorShare: 10000,
    status: "active",
    splits: [
      { name: "Sarah Chen", role: "Frontend", amount: 5000, status: "in-progress" },
      { name: "Mike Johnson", role: "Backend", amount: 5000, status: "pending" },
    ],
  },
  {
    id: "2",
    title: "Mobile App Development",
    client: "StartupXYZ",
    totalAmount: 15000,
    agencyShare: 9000,
    subcontractorShare: 6000,
    status: "active",
    splits: [
      { name: "Emily Davis", role: "UI Design", amount: 3000, status: "approved" },
      { name: "Sarah Chen", role: "React Native", amount: 3000, status: "in-progress" },
    ],
  },
]

export const metadata = {
  title: "Agency Dashboard - PaySure",
  description: "Manage your agency projects and subcontractors",
}

export default function AgencyDashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="agency" userName="Digital Agency Pro" />

      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Agency Dashboard</h1>
          <p className="text-muted-foreground">Manage cascading escrow payments and subcontractors</p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Escrow"
            value="$40,000"
            description="Client funds in escrow"
            icon={<DollarSign className="h-5 w-5" />}
            trend={{ value: 15, positive: true }}
          />
          <StatsCard
            title="Agency Earnings"
            value="$24,000"
            description="Your share (60%)"
            icon={<TrendingUp className="h-5 w-5" />}
            trend={{ value: 8, positive: true }}
          />
          <StatsCard
            title="Subcontractor Payouts"
            value="$16,000"
            description="Reserved for subs"
            icon={<GitBranch className="h-5 w-5" />}
          />
          <StatsCard
            title="Active Subcontractors"
            value="3"
            description="Working on projects"
            icon={<Users className="h-5 w-5" />}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cascading Projects */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-border">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">Cascading Escrow Projects</CardTitle>
                  <CardDescription>Projects with split-payment configurations</CardDescription>
                </div>
                <Link href="/agency/projects/new">
                  <Button className="bg-primary hover:bg-primary/90">New Project</Button>
                </Link>
              </CardHeader>
              <CardContent className="space-y-6">
                {mockCascadingProjects.map((project) => (
                  <div key={project.id} className="border border-border rounded-lg p-4 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{project.title}</h3>
                        <p className="text-sm text-muted-foreground">{project.client}</p>
                      </div>
                      <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary">
                        {project.status}
                      </Badge>
                    </div>

                    {/* Payment Split Visualization */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Total Escrow</span>
                        <span className="font-semibold text-foreground">${project.totalAmount.toLocaleString()}</span>
                      </div>
                      <div className="h-3 rounded-full bg-muted flex overflow-hidden">
                        <div
                          className="bg-primary h-full"
                          style={{ width: `${(project.agencyShare / project.totalAmount) * 100}%` }}
                        />
                        <div
                          className="bg-secondary h-full"
                          style={{ width: `${(project.subcontractorShare / project.totalAmount) * 100}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-primary" />
                          <span className="text-muted-foreground">Agency: ${project.agencyShare.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-secondary" />
                          <span className="text-muted-foreground">
                            Subs: ${project.subcontractorShare.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Subcontractor Splits */}
                    <div className="border-t border-border pt-4">
                      <p className="text-sm font-medium text-foreground mb-3">Payment Waterfall</p>
                      <div className="space-y-2">
                        {project.splits.map((split, idx) => (
                          <div key={idx} className="flex items-center justify-between bg-muted/50 rounded-lg p-3">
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
                              {split.status === "approved" ? (
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                              ) : (
                                <Clock className="h-4 w-4 text-secondary" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link href={`/agency/projects/${project.id}`}>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Subcontractors Sidebar */}
          <div className="space-y-6">
            <Card className="border-border">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-foreground">Subcontractors</CardTitle>
                <Link href="/agency/subcontractors">
                  <Button variant="ghost" size="sm" className="text-primary">
                    View All
                  </Button>
                </Link>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockSubcontractors.map((sub) => (
                  <div key={sub.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {sub.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">{sub.name}</p>
                        <p className="text-xs text-muted-foreground">{sub.specialty}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">${sub.pendingPayout.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{sub.activeProjects} projects</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/agency/subcontractors/invite" className="block">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Users className="mr-2 h-4 w-4" />
                    Invite Subcontractor
                  </Button>
                </Link>
                <Link href="/agency/projects/new" className="block">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Briefcase className="mr-2 h-4 w-4" />
                    Create Project with Splits
                  </Button>
                </Link>
                <Link href="/agency/payments/release" className="block">
                  <Button className="w-full justify-start bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                    <GitBranch className="mr-2 h-4 w-4" />
                    Release Cascading Payment
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
