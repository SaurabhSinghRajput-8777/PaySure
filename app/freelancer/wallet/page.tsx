import { DashboardHeader } from "@/components/layout/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  CheckCircle2,
  DollarSign,
  CreditCard,
  Building,
} from "lucide-react"

const transactions = [
  {
    id: "1",
    type: "credit",
    amount: 1500,
    description: "Design Mockups - E-commerce Website",
    client: "TechCorp Inc.",
    date: "Jan 14, 2026",
    status: "completed",
  },
  {
    id: "2",
    type: "withdrawal",
    amount: 2000,
    description: "Withdrawal to Bank Account",
    client: "****1234",
    date: "Jan 10, 2026",
    status: "completed",
  },
  {
    id: "3",
    type: "credit",
    amount: 500,
    description: "Final Delivery - Logo Design",
    client: "LocalBiz",
    date: "Jan 8, 2026",
    status: "completed",
  },
  {
    id: "4",
    type: "pending",
    amount: 2000,
    description: "Frontend Development - E-commerce Website",
    client: "TechCorp Inc.",
    date: "Pending approval",
    status: "pending",
  },
]

export const metadata = {
  title: "Wallet - PaySure",
  description: "Manage your earnings and withdrawals",
}

export default function WalletPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="freelancer" userName="John Doe" />

      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Wallet</h1>
          <p className="text-muted-foreground">Manage your earnings and withdrawals</p>
        </div>

        {/* Balance Cards */}
        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <Card className="bg-primary text-primary-foreground border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Wallet className="h-8 w-8 opacity-80" />
                <Badge className="bg-primary-foreground/20 text-primary-foreground border-0">Available</Badge>
              </div>
              <p className="text-sm opacity-80">Available Balance</p>
              <p className="text-3xl font-bold mt-1">$8,250</p>
              <Button className="mt-4 w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                Withdraw Funds
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-secondary text-secondary-foreground border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Clock className="h-8 w-8 opacity-80" />
                <Badge className="bg-secondary-foreground/20 text-secondary-foreground border-0">In Escrow</Badge>
              </div>
              <p className="text-sm opacity-80">Pending Release</p>
              <p className="text-3xl font-bold mt-1">$12,500</p>
              <p className="text-sm opacity-70 mt-4">From 4 active projects</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <DollarSign className="h-8 w-8 text-primary" />
                <Badge variant="outline" className="border-green-500/30 text-green-600">
                  This Month
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">Total Earned</p>
              <p className="text-3xl font-bold text-foreground mt-1">$4,500</p>
              <p className="text-sm text-green-600 mt-4">+23% from last month</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Transactions */}
          <div className="lg:col-span-2">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            tx.type === "credit"
                              ? "bg-green-500/10"
                              : tx.type === "withdrawal"
                                ? "bg-red-500/10"
                                : "bg-yellow-500/10"
                          }`}
                        >
                          {tx.type === "credit" ? (
                            <ArrowDownLeft className="h-5 w-5 text-green-500" />
                          ) : tx.type === "withdrawal" ? (
                            <ArrowUpRight className="h-5 w-5 text-red-500" />
                          ) : (
                            <Clock className="h-5 w-5 text-yellow-500" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{tx.description}</p>
                          <p className="text-sm text-muted-foreground">
                            {tx.client} • {tx.date}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-semibold ${
                            tx.type === "credit"
                              ? "text-green-600"
                              : tx.type === "withdrawal"
                                ? "text-red-600"
                                : "text-yellow-600"
                          }`}
                        >
                          {tx.type === "withdrawal" ? "-" : tx.type === "credit" ? "+" : ""}$
                          {tx.amount.toLocaleString()}
                        </p>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground justify-end">
                          {tx.status === "completed" ? (
                            <>
                              <CheckCircle2 className="h-3 w-3 text-green-500" />
                              Completed
                            </>
                          ) : (
                            <>
                              <Clock className="h-3 w-3 text-yellow-500" />
                              Pending
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Withdrawal Methods */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Withdrawal Methods</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                      <Building className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">Bank Account</p>
                      <p className="text-xs text-muted-foreground">****1234</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Primary
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-secondary/10 flex items-center justify-center">
                      <CreditCard className="h-4 w-4 text-secondary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">Debit Card</p>
                      <p className="text-xs text-muted-foreground">****5678</p>
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-2 border-border bg-transparent">
                  Add Payment Method
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Escrow Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">E-commerce Website</span>
                  <span className="font-medium text-foreground">$3,500</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Mobile App UI</span>
                  <span className="font-medium text-foreground">$3,000</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Marketing Website</span>
                  <span className="font-medium text-foreground">$4,000</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Dashboard Design</span>
                  <span className="font-medium text-foreground">$2,000</span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="font-medium text-foreground">Total in Escrow</span>
                  <span className="font-bold text-primary">$12,500</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
