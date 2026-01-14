"use client"

import { DashboardHeader } from "@/components/layout/dashboard-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Plus, Search, MoreVertical, Mail, DollarSign, Briefcase, Star } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"

const mockSubcontractors = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah@email.com",
    specialty: "Frontend Development",
    skills: ["React", "TypeScript", "Tailwind"],
    activeProjects: 2,
    completedProjects: 12,
    totalEarned: 24500,
    pendingPayout: 2400,
    rating: 4.9,
    status: "active",
  },
  {
    id: "2",
    name: "Mike Johnson",
    email: "mike@email.com",
    specialty: "Backend Development",
    skills: ["Node.js", "Python", "PostgreSQL"],
    activeProjects: 1,
    completedProjects: 8,
    totalEarned: 18200,
    pendingPayout: 1800,
    rating: 4.7,
    status: "active",
  },
  {
    id: "3",
    name: "Emily Davis",
    email: "emily@email.com",
    specialty: "UI/UX Design",
    skills: ["Figma", "Adobe XD", "Prototyping"],
    activeProjects: 3,
    completedProjects: 15,
    totalEarned: 32100,
    pendingPayout: 3200,
    rating: 5.0,
    status: "active",
  },
  {
    id: "4",
    name: "Alex Rivera",
    email: "alex@email.com",
    specialty: "Mobile Development",
    skills: ["React Native", "Flutter", "Swift"],
    activeProjects: 0,
    completedProjects: 6,
    totalEarned: 14800,
    pendingPayout: 0,
    rating: 4.6,
    status: "available",
  },
]

export default function SubcontractorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="agency" userName="Digital Agency Pro" />

      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Subcontractors</h1>
            <p className="text-muted-foreground">Manage your team for cascading payments</p>
          </div>
          <Link href="/agency/subcontractors/invite">
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Invite Subcontractor
            </Button>
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search subcontractors..." className="pl-10 bg-background border-border" />
        </div>

        {/* Subcontractor Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {mockSubcontractors.map((sub) => (
            <Card key={sub.id} className="border-border">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-14 w-14">
                      <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                        {sub.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-foreground">{sub.name}</h3>
                      <p className="text-sm text-muted-foreground">{sub.specialty}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{sub.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={
                        sub.status === "active"
                          ? "bg-green-500/10 text-green-600 border-green-500"
                          : "bg-secondary/10 text-secondary border-secondary"
                      }
                    >
                      {sub.status}
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                        <DropdownMenuItem>Assign to Project</DropdownMenuItem>
                        <DropdownMenuItem>Send Payment</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {sub.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="bg-muted text-muted-foreground">
                      {skill}
                    </Badge>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                      <Briefcase className="h-3 w-3" />
                      <span className="text-xs">Active</span>
                    </div>
                    <p className="font-semibold text-foreground">{sub.activeProjects}</p>
                  </div>
                  <div className="text-center border-x border-border">
                    <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                      <DollarSign className="h-3 w-3" />
                      <span className="text-xs">Pending</span>
                    </div>
                    <p className="font-semibold text-foreground">${sub.pendingPayout.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                      <DollarSign className="h-3 w-3" />
                      <span className="text-xs">Total</span>
                    </div>
                    <p className="font-semibold text-foreground">${sub.totalEarned.toLocaleString()}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-4">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Mail className="mr-2 h-4 w-4" />
                    Message
                  </Button>
                  <Link href={`/agency/projects/assign/${sub.id}`} className="flex-1">
                    <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                      Assign Work
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
