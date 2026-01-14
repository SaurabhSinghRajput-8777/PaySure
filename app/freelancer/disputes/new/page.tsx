import { DashboardHeader } from "@/components/layout/dashboard-header"
import { DisputeForm } from "@/components/dispute/dispute-form"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Open Dispute - PaySure",
  description: "Open a new dispute for your project",
}

export default function NewDisputePage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="freelancer" userName="John Doe" />

      <main className="container mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Back Button */}
          <Link href="/freelancer/disputes">
            <Button variant="ghost" className="mb-6 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Disputes
            </Button>
          </Link>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">Open a Dispute</h1>
            <p className="text-muted-foreground mt-1">Submit a dispute for mediation by PaySure</p>
          </div>

          {/* Form */}
          <DisputeForm userType="freelancer" />
        </div>
      </main>
    </div>
  )
}
