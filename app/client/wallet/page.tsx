import { DashboardHeader } from "@/components/layout/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Wallet, ArrowUpRight, Clock, CheckCircle2, DollarSign, Plus, AlertCircle } from "lucide-react"

const escrowProjects = [
  {
    id: "1",
    title: "E-commerce Website Redesign",
    freelancer: "John Doe",
    totalAmount: 5000,
    inEscrow: 3500,
    released: 1500,
    pendingApproval: 2000,
    milestones: 3,
    completedMilestones: 1,
  },
  {
    id: "2",
    title: "Mobile App UI Design",
    freelancer: "Sarah Smith",
    totalAmount: 3000,
    inEscrow: 3000,
    released: 0,
    pendingApproval: 0,
    milestones: 3,
    completedMilestones: 0,
  },
]

const recentPayments = [
  {
    id: "1",
    description: "Design Mockups - E-commerce Website",
    freelancer: "John Doe",
    amount: 1500,
    date: "Jan 14, 2026",
    status: "released",
  },
  {
    id: "2",
    description: "Escrow Deposit - Mobile App UI",
    freelancer: "Sarah Smith",
    amount: 3000,
    date: "Jan 12, 2026",
    status: "deposited",
  },
  {
    id: "3",
    description: "Final Delivery - Logo Design",
    freelancer: "Mike Johnson",
    amount: 500,
    date: "Jan 8, 2026",
    status: "released",
  },
]

export const metadata = {
  title: "Escrow - PaySure",
  description: "Manage your escrow deposits and payments",
}

export default function ClientWalletPage() {
  const totalInEscrow = escrowProjects.reduce((sum, p) => sum + p.inEscrow, 0)
  const totalPendingApproval = escrowProjects.reduce((sum, p) => sum + p.pendingApproval, 0)

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="client" userName="TechCorp" />

      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Escrow Management</h1>
            <p className="text-muted-foreground">Manage your project payments and escrow deposits</p>
          </div>
          <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
            <Plus className="h-4 w-4 mr-2" />
            Add Funds
          </Button>
        </div>

        {/* Balance Cards */}
        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <Card className="bg-secondary text-secondary-foreground border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Wallet className="h-8 w-8 opacity-80" />
                <Badge className="bg-secondary-foreground/20 text-secondary-foreground border-0">Secured</Badge>
              </div>
              <p className="text-sm opacity-80">Total in Escrow</p>
              <p className="text-3xl font-bold mt-1">${totalInEscrow.toLocaleString()}</p>
              <p className="text-sm opacity-70 mt-4">Across {escrowProjects.length} projects</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Clock className="h-8 w-8 text-yellow-500" />
                <Badge variant="outline" className="border-yellow-500/30 text-yellow-600">
                  Action Needed
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">Pending Approval</p>
              <p className="text-3xl font-bold text-foreground mt-1">${totalPendingApproval.toLocaleString()}</p>
              <p className="text-sm text-yellow-600 mt-4">Review milestones to release</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <DollarSign className="h-8 w-8 text-green-500" />
                <Badge variant="outline" className="border-green-500/30 text-green-600">
                  This Month
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">Total Released</p>
              <p className="text-3xl font-bold text-foreground mt-1">$5,500</p>
              <p className="text-sm text-green-600 mt-4">To 3 freelancers</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Escrow Projects */}
          <div className="lg:col-span-2">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Active Escrow Deposits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {escrowProjects.map((project) => (
                  <div key={project.id} className="p-4 border border-border rounded-lg">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-medium text-foreground">{project.title}</h3>
                        <p className="text-sm text-muted-foreground">Freelancer: {project.freelancer}</p>
                      </div>
                      {project.pendingApproval > 0 && (
                        <Badge className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">
                          <AlertCircle className="h-3 w-3 mr-1" />
                          Review Pending
                        </Badge>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Project Progress</span>
                        <span className="font-medium text-foreground">
                          {project.completedMilestones}/{project.milestones} milestones
                        </span>
                      </div>
                      <Progress value={(project.completedMilestones / project.milestones) * 100} className="h-2" />

                      <div className="grid grid-cols-3 gap-4 pt-2">
                        <div>
                          <p className="text-xs text-muted-foreground">Total</p>
                          <p className="font-semibold text-foreground">${project.totalAmount.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">In Escrow</p>
                          <p className="font-semibold text-secondary">${project.inEscrow.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Released</p>
                          <p className="font-semibold text-green-600">${project.released.toLocaleString()}</p>
                        </div>
                      </div>

                      {project.pendingApproval > 0 && (
                        <div className="flex items-center justify-between pt-3 border-t border-border">
                          <span className="text-sm text-muted-foreground">
                            ${project.pendingApproval.toLocaleString()} awaiting your approval
                          </span>
                          <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            Review & Approve
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Recent Payments */}
          <div>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Recent Payments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentPayments.map((payment) => (
                  <div key={payment.id} className="flex items-start gap-3 pb-3 border-b border-border last:border-0">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        payment.status === "released" ? "bg-green-500/10" : "bg-secondary/10"
                      }`}
                    >
                      {payment.status === "released" ? (
                        <ArrowUpRight className="h-4 w-4 text-green-500" />
                      ) : (
                        <Wallet className="h-4 w-4 text-secondary" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{payment.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {payment.freelancer} • {payment.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-sm font-semibold ${payment.status === "released" ? "text-green-600" : "text-secondary"}`}
                      >
                        ${payment.amount.toLocaleString()}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground justify-end">
                        <CheckCircle2 className="h-3 w-3" />
                        {payment.status === "released" ? "Released" : "Deposited"}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
