import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, CheckCircle, Clock, ExternalLink, Calendar, Briefcase, TrendingUp } from "lucide-react"
import Link from "next/link"

// This would be fetched from API based on userId
const getMockUserData = (userId: string) => {
  if (userId.includes("techcorp")) {
    return {
      type: "client" as const,
      name: "TechCorp Inc.",
      title: "Technology & Software Development",
      score: 92,
      tier: "Gold",
      metrics: {
        paymentSpeed: 94,
        approvalRate: 96,
        disputeRate: 98,
      },
      totalProjects: 30,
      totalPaid: 124500,
      memberSince: "March 2022",
      verified: true,
    }
  }
  return {
    type: "freelancer" as const,
    name: "John Doe",
    title: "Senior UI/UX Designer & Developer",
    score: 95,
    tier: "Platinum",
    metrics: {
      onTimeDelivery: 96,
      completionRate: 98,
      disputeRate: 94,
    },
    totalProjects: 50,
    totalEarned: 87500,
    memberSince: "January 2023",
    verified: true,
  }
}

export default async function VerifyPage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params
  const user = getMockUserData(userId)

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Platinum":
        return "from-[#1d546d] to-[#5f9598]"
      case "Gold":
        return "from-amber-500 to-yellow-400"
      case "Silver":
        return "from-gray-400 to-gray-300"
      default:
        return "from-amber-700 to-amber-600"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#061e29] to-[#1d546d] flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        {/* Verification Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full mb-4">
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">Verified PaySure Profile</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Trust Score Verification</h1>
          <p className="text-white/70 mt-2">This profile has been verified by PaySure</p>
        </div>

        {/* Main Card */}
        <Card className="overflow-hidden">
          <div className={`bg-gradient-to-r ${getTierColor(user.tier)} p-6 text-white`}>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-full">
                <Shield className="h-10 w-10" />
              </div>
              <div className="flex-1">
                <p className="text-sm opacity-80">
                  PaySure Verified {user.type === "freelancer" ? "Freelancer" : "Client"}
                </p>
                <h2 className="text-2xl font-bold">{user.name}</h2>
                <p className="text-sm opacity-80">{user.title}</p>
              </div>
              <div className="text-right">
                <p className="text-5xl font-bold">{user.score}%</p>
                <Badge variant="secondary" className="bg-white/20 text-white border-0 mt-1">
                  {user.tier} Tier
                </Badge>
              </div>
            </div>
          </div>

          <CardContent className="p-6 space-y-6">
            {/* Score Breakdown */}
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">Trust Metrics</h3>
              {user.type === "freelancer" ? (
                <>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      On-Time Delivery
                    </span>
                    <span className="font-semibold text-green-600">{user.metrics.onTimeDelivery}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle className="h-4 w-4" />
                      Completion Rate
                    </span>
                    <span className="font-semibold text-green-600">{user.metrics.completionRate}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Shield className="h-4 w-4" />
                      Dispute Resolution
                    </span>
                    <span className="font-semibold text-green-600">{user.metrics.disputeRate}%</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <TrendingUp className="h-4 w-4" />
                      Payment Speed
                    </span>
                    <span className="font-semibold text-green-600">{user.metrics.paymentSpeed}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle className="h-4 w-4" />
                      Approval Rate
                    </span>
                    <span className="font-semibold text-green-600">{user.metrics.approvalRate}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Shield className="h-4 w-4" />
                      Dispute Resolution
                    </span>
                    <span className="font-semibold text-green-600">{user.metrics.disputeRate}%</span>
                  </div>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#1d546d]">{user.totalProjects}</p>
                <p className="text-sm text-muted-foreground">Projects Completed</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#5f9598]">
                  ${(user.type === "freelancer" ? user.totalEarned : user.totalPaid).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">
                  {user.type === "freelancer" ? "Total Earned" : "Total Paid"}
                </p>
              </div>
            </div>

            {/* Verification Info */}
            <div className="flex items-center justify-between text-sm text-muted-foreground border-t pt-4">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Member since {user.memberSince}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="h-4 w-4" />
                Verified {user.type}
              </span>
            </div>

            {/* CTA */}
            <div className="space-y-3">
              <Button className="w-full bg-[#1d546d] hover:bg-[#1d546d]/90 gap-2" asChild>
                <Link href="/">
                  <ExternalLink className="h-4 w-4" />
                  Hire on PaySure
                </Link>
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                This verification was generated by PaySure.
                <br />
                Scores are updated in real-time based on platform activity.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6">
          <Link href="/" className="text-white/70 hover:text-white text-sm flex items-center justify-center gap-2">
            <Shield className="h-4 w-4" />
            Powered by PaySure
          </Link>
        </div>
      </div>
    </div>
  )
}
