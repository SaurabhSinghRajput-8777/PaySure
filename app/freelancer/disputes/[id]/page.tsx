import { DashboardHeader } from "@/components/layout/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Clock, User, FileText, MessageSquare, AlertTriangle } from "lucide-react"
import Link from "next/link"

const dispute = {
  id: "DSP-001",
  projectTitle: "Marketing Website",
  client: {
    name: "BigCo Ltd.",
    email: "contact@bigco.com",
  },
  category: "Payment Issue",
  subject: "Milestone payment not released after approval",
  description:
    "The client approved the second milestone on January 5th, but the payment of $2,000 has not been released to my account. I have waited for 5 days and reached out to the client twice via the platform messaging system with no response.",
  desiredOutcome:
    "I would like the approved milestone payment of $2,000 to be released immediately, plus compensation for the delay.",
  status: "in-review",
  createdAt: "Jan 10, 2026",
  amount: 2000,
  timeline: [
    {
      id: "1",
      type: "opened",
      message: "Dispute opened by John Doe",
      timestamp: "Jan 10, 2026, 10:30 AM",
    },
    {
      id: "2",
      type: "assigned",
      message: "Case assigned to PaySure mediator",
      timestamp: "Jan 10, 2026, 2:15 PM",
    },
    {
      id: "3",
      type: "response",
      message: "Client has been notified and given 48 hours to respond",
      timestamp: "Jan 11, 2026, 9:00 AM",
    },
    {
      id: "4",
      type: "update",
      message: "Mediator reviewing submitted evidence",
      timestamp: "Jan 12, 2026, 11:30 AM",
    },
  ],
}

export default function DisputeDetailPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="freelancer" userName="John Doe" />

      <main className="container mx-auto px-6 py-8">
        {/* Back Button */}
        <Link href="/freelancer/disputes">
          <Button variant="ghost" className="mb-6 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Disputes
          </Button>
        </Link>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-foreground">{dispute.id}</h1>
              <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">
                <Clock className="h-3 w-3 mr-1" />
                In Review
              </Badge>
            </div>
            <p className="text-muted-foreground mt-2">{dispute.subject}</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="border-border bg-transparent">
              Upload Evidence
            </Button>
            <Button variant="outline" className="border-red-500/30 text-red-600 hover:bg-red-500/10 bg-transparent">
              Escalate
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Dispute Details */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Dispute Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Project</p>
                  <p className="text-foreground">{dispute.projectTitle}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Category</p>
                  <Badge variant="outline" className="border-border">
                    {dispute.category}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Description</p>
                  <p className="text-foreground">{dispute.description}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Desired Outcome</p>
                  <p className="text-foreground">{dispute.desiredOutcome}</p>
                </div>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Resolution Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dispute.timeline.map((event, index) => (
                    <div key={event.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            event.type === "opened"
                              ? "bg-red-500/10"
                              : event.type === "assigned"
                                ? "bg-primary/10"
                                : event.type === "response"
                                  ? "bg-secondary/10"
                                  : "bg-yellow-500/10"
                          }`}
                        >
                          {event.type === "opened" ? (
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                          ) : event.type === "assigned" ? (
                            <User className="h-4 w-4 text-primary" />
                          ) : event.type === "response" ? (
                            <MessageSquare className="h-4 w-4 text-secondary" />
                          ) : (
                            <FileText className="h-4 w-4 text-yellow-600" />
                          )}
                        </div>
                        {index < dispute.timeline.length - 1 && <div className="w-0.5 h-full bg-border mt-2" />}
                      </div>
                      <div className="pb-6">
                        <p className="font-medium text-foreground">{event.message}</p>
                        <p className="text-sm text-muted-foreground">{event.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Add Comment */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Add Comment</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Add additional information or respond to the mediator..."
                  className="bg-background border-input min-h-24 mb-4"
                />
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Submit Comment</Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Amount in Dispute */}
            <Card className="bg-red-500/5 border-red-500/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <span className="font-medium text-foreground">Amount in Dispute</span>
                </div>
                <p className="text-3xl font-bold text-foreground">${dispute.amount.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground mt-2">Funds held until resolution</p>
              </CardContent>
            </Card>

            {/* Other Party */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Other Party</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-secondary/20 text-secondary">
                      {dispute.client.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">{dispute.client.name}</p>
                    <p className="text-sm text-muted-foreground">{dispute.client.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Case Details */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">Case Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Case ID</span>
                  <span className="text-foreground font-mono">{dispute.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Opened</span>
                  <span className="text-foreground">{dispute.createdAt}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Category</span>
                  <span className="text-foreground">{dispute.category}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Est. Resolution</span>
                  <span className="text-foreground">5-7 business days</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
