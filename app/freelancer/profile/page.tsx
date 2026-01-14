import { DashboardHeader } from "@/components/layout/dashboard-header"
import { TrustScoreBadge } from "@/components/trust/trust-score-badge"
import { ShareableBadge } from "@/components/trust/shareable-badge"
import { ScoreBreakdown } from "@/components/trust/score-breakdown"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Edit, MapPin, Calendar, Briefcase, Star, Award, TrendingUp } from "lucide-react"

const freelancerMetrics = [
  {
    name: "On-Time Delivery",
    score: 96,
    weight: 35,
    trend: "up" as const,
    description: "Delivered 48 of 50 milestones on or before deadline",
  },
  {
    name: "Completion Rate",
    score: 98,
    weight: 25,
    trend: "stable" as const,
    description: "Completed 49 of 50 projects without cancellation",
  },
  {
    name: "Dispute Rate",
    score: 94,
    weight: 20,
    trend: "up" as const,
    description: "Only 3 disputes in 50 projects, all resolved favorably",
  },
  {
    name: "Communication",
    score: 92,
    weight: 10,
    trend: "stable" as const,
    description: "Average response time: 2.3 hours",
  },
  {
    name: "Budget Accuracy",
    score: 88,
    weight: 10,
    trend: "down" as const,
    description: "44 of 50 projects completed within original budget",
  },
]

const projectHistory = [
  { client: "TechCorp Inc.", project: "E-commerce Website", amount: 5000, rating: 5, onTime: true },
  { client: "StartupXYZ", project: "Mobile App UI", amount: 3000, rating: 5, onTime: true },
  { client: "LocalBiz", project: "Brand Identity", amount: 1500, rating: 4, onTime: true },
  { client: "GlobalTech", project: "Dashboard Design", amount: 2500, rating: 5, onTime: false },
  { client: "Acme Corp", project: "Landing Pages", amount: 1200, rating: 5, onTime: true },
]

export const metadata = {
  title: "My Profile - PaySure",
  description: "View and manage your PaySure trust profile",
}

export default function FreelancerProfile() {
  const overallScore = 95

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="freelancer" userName="John Doe" />

      <main className="container mx-auto px-6 py-8">
        {/* Profile Header */}
        <Card className="mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-[#061e29] to-[#1d546d] h-32" />
          <CardContent className="relative pt-0">
            <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-16">
              <Avatar className="h-32 w-32 border-4 border-background">
                <AvatarImage src="/professional-freelancer.jpg" />
                <AvatarFallback className="text-2xl bg-[#1d546d] text-white">JD</AvatarFallback>
              </Avatar>
              <div className="flex-1 pb-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">John Doe</h1>
                    <p className="text-muted-foreground">Senior UI/UX Designer & Developer</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        San Francisco, CA
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Member since 2023
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        50 projects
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
              type="freelancer"
              score={overallScore}
              onTimeRate={96}
              completionRate={98}
              totalProjects={50}
              verifiedSince="Jan 2023"
            />

            {/* Score Breakdown */}
            <ScoreBreakdown type="freelancer" metrics={freelancerMetrics} />

            {/* Project History */}
            <Card>
              <CardHeader>
                <CardTitle>Project History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {projectHistory.map((project, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-medium">{project.project}</p>
                        <p className="text-sm text-muted-foreground">{project.client}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge
                          variant={project.onTime ? "default" : "secondary"}
                          className={project.onTime ? "bg-green-600" : ""}
                        >
                          {project.onTime ? "On Time" : "Late"}
                        </Badge>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < project.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                        <span className="font-semibold text-[#1d546d]">${project.amount.toLocaleString()}</span>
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
            <ShareableBadge userId="john-doe-123" type="freelancer" score={overallScore} userName="John Doe" />

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#1d546d]" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-2 bg-gradient-to-r from-[#1d546d]/10 to-[#5f9598]/10 rounded-lg">
                  <div className="p-2 bg-[#1d546d] rounded-full">
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Top Performer</p>
                    <p className="text-xs text-muted-foreground">Top 5% delivery rate</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 bg-gradient-to-r from-amber-500/10 to-yellow-400/10 rounded-lg">
                  <div className="p-2 bg-amber-500 rounded-full">
                    <Star className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">5-Star Streak</p>
                    <p className="text-xs text-muted-foreground">10 consecutive 5-star reviews</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 bg-gradient-to-r from-green-500/10 to-emerald-400/10 rounded-lg">
                  <div className="p-2 bg-green-600 rounded-full">
                    <Briefcase className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">50 Club</p>
                    <p className="text-xs text-muted-foreground">Completed 50+ projects</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
