import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Calendar, DollarSign, ArrowRight } from "lucide-react"

interface Milestone {
  id: string
  title: string
  amount: number
  status: "pending" | "in-progress" | "completed" | "approved"
}

interface ProjectCardProps {
  id: string
  title: string
  client: string
  totalAmount: number
  milestones: Milestone[]
  dueDate: string
  status: "active" | "pending" | "completed" | "disputed"
  userType: "freelancer" | "client"
}

export function ProjectCard({
  id,
  title,
  client,
  totalAmount,
  milestones,
  dueDate,
  status,
  userType,
}: ProjectCardProps) {
  const completedMilestones = milestones.filter((m) => m.status === "approved").length
  const progress = (completedMilestones / milestones.length) * 100

  const statusColors = {
    active: "bg-green-500/10 text-green-600 border-green-500/20",
    pending: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    completed: "bg-primary/10 text-primary border-primary/20",
    disputed: "bg-red-500/10 text-red-600 border-red-500/20",
  }

  return (
    <Card className="bg-card border-border hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-foreground">{title}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {userType === "freelancer" ? `Client: ${client}` : `Freelancer: ${client}`}
            </p>
          </div>
          <Badge variant="outline" className={statusColors[status]}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <DollarSign className="h-4 w-4" />
            <span>${totalAmount.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{dueDate}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium text-foreground">
              {completedMilestones}/{milestones.length} milestones
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardContent>
      <CardFooter className="pt-2">
        <Link href={`/${userType}/projects/${id}`} className="w-full">
          <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted bg-transparent">
            View Details
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
