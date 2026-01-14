import { DashboardHeader } from "@/components/layout/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, FileText, DollarSign, Clock, CheckCircle2 } from "lucide-react"
import Link from "next/link"

const mockInvoices = [
  {
    id: "INV-001",
    projectTitle: "E-commerce Website Redesign",
    client: "TechCorp Inc.",
    totalAmount: 5000,
    paidAmount: 1500,
    status: "active",
    createdAt: "Jan 10, 2026",
    milestones: 3,
    completedMilestones: 1,
  },
  {
    id: "INV-002",
    projectTitle: "Mobile App UI Design",
    client: "StartupXYZ",
    totalAmount: 3000,
    paidAmount: 0,
    status: "pending",
    createdAt: "Jan 12, 2026",
    milestones: 3,
    completedMilestones: 0,
  },
  {
    id: "INV-003",
    projectTitle: "Logo & Brand Identity",
    client: "LocalBiz",
    totalAmount: 1500,
    paidAmount: 1500,
    status: "completed",
    createdAt: "Dec 15, 2025",
    milestones: 3,
    completedMilestones: 3,
  },
]

export const metadata = {
  title: "Invoices - PaySure",
  description: "Manage your invoices and track payments",
}

export default function InvoicesPage() {
  const statusColors: Record<string, string> = {
    active: "bg-green-500/10 text-green-600 border-green-500/20",
    pending: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    completed: "bg-primary/10 text-primary border-primary/20",
    disputed: "bg-red-500/10 text-red-600 border-red-500/20",
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="freelancer" userName="John Doe" />

      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Invoices</h1>
            <p className="text-muted-foreground">Manage and track all your invoices</p>
          </div>
          <Link href="/freelancer/invoices/new">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Invoices</p>
                <p className="text-xl font-bold text-foreground">{mockInvoices.length}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Earned</p>
                <p className="text-xl font-bold text-foreground">
                  ${mockInvoices.reduce((sum, inv) => sum + inv.paidAmount, 0).toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-xl font-bold text-foreground">
                  ${mockInvoices.reduce((sum, inv) => sum + (inv.totalAmount - inv.paidAmount), 0).toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Invoice List */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg text-foreground">All Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockInvoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-medium text-foreground">{invoice.projectTitle}</h3>
                        <Badge variant="outline" className={statusColors[invoice.status]}>
                          {invoice.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {invoice.client} • {invoice.id} • {invoice.createdAt}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-3 w-3" />
                        {invoice.completedMilestones}/{invoice.milestones} milestones completed
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 sm:gap-6">
                    <div className="text-right">
                      <p className="font-semibold text-foreground">${invoice.totalAmount.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">${invoice.paidAmount.toLocaleString()} paid</p>
                    </div>
                    <Link href={`/freelancer/invoices/${invoice.id}`}>
                      <Button variant="outline" size="sm" className="border-border bg-transparent">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
