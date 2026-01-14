import { DashboardHeader } from "@/components/layout/dashboard-header"
import { TrustScoreBadge } from "@/components/trust/trust-score-badge"
import { ShareableBadge } from "@/components/trust/shareable-badge"
import { ScoreBreakdown } from "@/components/trust/score-breakdown"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Edit, MapPin, Calendar, Briefcase, Star, Award, DollarSign, Clock, CheckCircle } from "lucide-react"

const clientMetrics = [
  {
    name: "Payment Speed",
    score: 94,
    weight: 40,
    trend: "up" as const,
    description: "Average payment release: 1.2 days after approval",
  },
  {
    name: "Approval Rate",
    score: 96,
    weight: 25,
    trend: "stable" as const,
    description: "Approved 96% of submitted milestones on first review",
  },
  {
    name: "Dispute Rate",
    score: 98,
    weight: 20,
    trend: "up" as const,
    description: "Only 1 dispute in 30 projects",
  },
  {
    name: "Communication",
    score: 90,
    weight: 15,
    trend: "stable" as const,
    description: "Clear project briefs and timely feedback",
  },
]

const paymentHistory = [
  { freelancer: "John Doe", project: "E-commerce Website", amount: 5000, paidOnTime: true, rating: 5 },
  { freelancer: "Sarah Smith", project: "Mobile App UI", amount: 3000, paidOnTime: true, rating: 5 },
  { freelancer: "Mike Johnson", project: "API Development", amount: 4500, paidOnTime: true, rating: 4 },
  { freelancer: "Emily Brown", project: "Content Writing", amount: 1200, paidOnTime: false, rating: 5 },
  { freelancer: "Alex Chen", project: "Logo Design", amount: 800, paidOnTime: true, rating: 5 },
]

export const metadata = {
  title: "Company Profile - PaySure",
  description: "View and manage your PaySure company profile",
}

export default function ClientProfile() {
  const overallScore = 92

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="client" userName="TechCorp" />

      <main className="container mx-auto px-6 py-8">
        {/* Profile Header */}
        <Card className="mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-[#5f9598] to-[#1d546d] h-32" />
          <CardContent className="relative pt-0">
            <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-16">
              <Avatar className="h-32 w-32 border-4 border-background">
                <AvatarImage src="/tech-company-logo.jpg" />
                <AvatarFallback className="text-2xl bg-[#5f9598] text-white">TC</AvatarFallback>
              </Avatar>
              <div className="flex-1 pb-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">TechCorp Inc.</h1>
                    <p className="text-muted-foreground">Technology & Software Development</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        New York, NY
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Member since 2022
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        30 projects
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <Edit className="h-4 w-4" />
                    Edit Profile
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Trust Score Card */}
            <TrustScoreBadge
              type="client"
              score={overallScore}
              paymentReliability={94}
              completionRate={96}
              totalProjects={30}
              verifiedSince="Mar 2022"
            />

            {/* Score Breakdown */}
            <ScoreBreakdown type="client" metrics={clientMetrics} />

            {/* Payment History */}
            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentHistory.map((payment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-medium">{payment.project}</p>
                        <p className="text-sm text-muted-foreground">Paid to {payment.freelancer}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge
                          variant={payment.paidOnTime ? "default" : "secondary"}
                          className={payment.paidOnTime ? "bg-green-600" : ""}
                        >
                          {payment.paidOnTime ? "Paid on Time" : "Delayed"}
                        </Badge>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < payment.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                        <span className="font-semibold text-[#5f9598]">${payment.amount.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Shareable Badge */}
            <ShareableBadge userId="techcorp-456" type="client" score={overallScore} userName="TechCorp Inc." />

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#5f9598]" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-2 bg-gradient-to-r from-[#5f9598]/10 to-[#1d546d]/10 rounded-lg">
                  <div className="p-2 bg-[#5f9598] rounded-full">
                    <DollarSign className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Trusted Payer</p>
                    <p className="text-xs text-muted-foreground">90%+ on-time payments</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 bg-gradient-to-r from-amber-500/10 to-yellow-400/10 rounded-lg">
                  <div className="p-2 bg-amber-500 rounded-full">
                    <Clock className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Quick Approver</p>
                    <p className="text-xs text-muted-foreground">Avg approval: 1.2 days</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 bg-gradient-to-r from-green-500/10 to-emerald-400/10 rounded-lg">
                  <div className="p-2 bg-green-600 rounded-full">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Zero Disputes</p>
                    <p className="text-xs text-muted-foreground">Clean payment record</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Paid</span>
                  <span className="font-bold text-[#5f9598]">$124,500</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Freelancers Hired</span>
                  <span className="font-bold">18</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Avg Project Size</span>
                  <span className="font-bold">$4,150</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Repeat Hires</span>
                  <span className="font-bold">67%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
