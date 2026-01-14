"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, Trash2, DollarSign, Calendar, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Milestone {
  id: string
  title: string
  description: string
  amount: number
  dueDate: string
}

export function CreateInvoiceForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    projectTitle: "",
    clientEmail: "",
    description: "",
  })

  const [milestones, setMilestones] = useState<Milestone[]>([
    { id: "1", title: "", description: "", amount: 0, dueDate: "" },
  ])

  const addMilestone = () => {
    setMilestones([...milestones, { id: Date.now().toString(), title: "", description: "", amount: 0, dueDate: "" }])
  }

  const removeMilestone = (id: string) => {
    if (milestones.length > 1) {
      setMilestones(milestones.filter((m) => m.id !== id))
    }
  }

  const updateMilestone = (id: string, field: keyof Milestone, value: string | number) => {
    setMilestones(milestones.map((m) => (m.id === id ? { ...m, [field]: value } : m)))
  }

  const totalAmount = milestones.reduce((sum, m) => sum + (m.amount || 0), 0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Invoice submitted:", { ...formData, milestones, totalAmount })
    router.push("/freelancer/invoices")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Project Details */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Project Details</CardTitle>
          <CardDescription>Enter the basic information about your project</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="projectTitle" className="text-foreground">
                Project Title
              </Label>
              <Input
                id="projectTitle"
                placeholder="E.g., Website Redesign"
                value={formData.projectTitle}
                onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
                required
                className="bg-background border-input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="clientEmail" className="text-foreground">
                Client Email
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="clientEmail"
                  type="email"
                  placeholder="client@example.com"
                  className="pl-10 bg-background border-input"
                  value={formData.clientEmail}
                  onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description" className="text-foreground">
              Project Description
            </Label>
            <Textarea
              id="description"
              placeholder="Describe the project scope and deliverables..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="bg-background border-input min-h-24"
            />
          </div>
        </CardContent>
      </Card>

      {/* Milestones */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg text-foreground">Milestones</CardTitle>
              <CardDescription>Define payment milestones for your project</CardDescription>
            </div>
            <Button type="button" variant="outline" onClick={addMilestone} className="border-border bg-transparent">
              <Plus className="h-4 w-4 mr-2" />
              Add Milestone
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {milestones.map((milestone, index) => (
            <div key={milestone.id} className="p-4 border border-border rounded-lg bg-muted/30">
              <div className="flex items-center justify-between mb-4">
                <span className="font-medium text-foreground">Milestone {index + 1}</span>
                {milestones.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeMilestone(milestone.id)}
                    className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Title</Label>
                  <Input
                    placeholder="E.g., Design Mockups"
                    value={milestone.title}
                    onChange={(e) => updateMilestone(milestone.id, "title", e.target.value)}
                    required
                    className="bg-background border-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Amount</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="number"
                      placeholder="1000"
                      className="pl-10 bg-background border-input"
                      value={milestone.amount || ""}
                      onChange={(e) => updateMilestone(milestone.id, "amount", Number(e.target.value))}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Due Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="date"
                      className="pl-10 bg-background border-input"
                      value={milestone.dueDate}
                      onChange={(e) => updateMilestone(milestone.id, "dueDate", e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Description</Label>
                  <Input
                    placeholder="What will be delivered..."
                    value={milestone.description}
                    onChange={(e) => updateMilestone(milestone.id, "description", e.target.value)}
                    className="bg-background border-input"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Summary and Submit */}
      <Card className="bg-primary text-primary-foreground border-0">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm opacity-80">Total Invoice Amount</p>
              <p className="text-3xl font-bold">${totalAmount.toLocaleString()}</p>
              <p className="text-sm opacity-80">{milestones.length} milestone(s)</p>
            </div>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                Send Invoice
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </form>
  )
}
