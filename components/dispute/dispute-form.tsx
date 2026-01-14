"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AlertTriangle, Upload, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface DisputeFormProps {
  projectId?: string
  projectTitle?: string
  userType: "freelancer" | "client"
}

export function DisputeForm({ projectId, projectTitle, userType }: DisputeFormProps) {
  const router = useRouter()
  const [formData, setFormData] = useState({
    project: projectId || "",
    category: "",
    subject: "",
    description: "",
    desiredOutcome: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Dispute submitted:", formData)
    router.push(`/${userType}/disputes`)
  }

  const disputeCategories = [
    { value: "quality", label: "Quality of Work" },
    { value: "deadline", label: "Missed Deadline" },
    { value: "scope", label: "Scope Disagreement" },
    { value: "payment", label: "Payment Issue" },
    { value: "communication", label: "Communication Breakdown" },
    { value: "other", label: "Other" },
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Warning Banner */}
      <Card className="bg-yellow-500/10 border-yellow-500/30">
        <CardContent className="p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-yellow-700">Before Opening a Dispute</p>
            <p className="text-yellow-600 mt-1">
              We recommend trying to resolve the issue directly with the{" "}
              {userType === "freelancer" ? "client" : "freelancer"} first. Disputes can take 5-7 business days to
              resolve and may affect your platform rating.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Dispute Details */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Dispute Details</CardTitle>
          <CardDescription>Provide information about your dispute</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!projectId && (
            <div className="space-y-2">
              <Label htmlFor="project" className="text-foreground">
                Select Project
              </Label>
              <Select value={formData.project} onValueChange={(v) => setFormData({ ...formData, project: v })}>
                <SelectTrigger className="bg-background border-input">
                  <SelectValue placeholder="Select a project" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">E-commerce Website Redesign</SelectItem>
                  <SelectItem value="2">Mobile App UI Design</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {projectTitle && (
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Project</p>
              <p className="font-medium text-foreground">{projectTitle}</p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="category" className="text-foreground">
              Dispute Category
            </Label>
            <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
              <SelectTrigger className="bg-background border-input">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {disputeCategories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject" className="text-foreground">
              Subject
            </Label>
            <Input
              id="subject"
              placeholder="Brief summary of the issue"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              required
              className="bg-background border-input"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-foreground">
              Detailed Description
            </Label>
            <Textarea
              id="description"
              placeholder="Provide a detailed description of the issue, including relevant dates, communications, and any attempts to resolve the matter..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="bg-background border-input min-h-32"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="desiredOutcome" className="text-foreground">
              Desired Outcome
            </Label>
            <Textarea
              id="desiredOutcome"
              placeholder="What resolution would you consider fair?"
              value={formData.desiredOutcome}
              onChange={(e) => setFormData({ ...formData, desiredOutcome: e.target.value })}
              className="bg-background border-input min-h-24"
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Evidence Upload */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Supporting Evidence</CardTitle>
          <CardDescription>Upload any relevant documents, screenshots, or communications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm font-medium text-foreground">Drop files here or click to upload</p>
            <p className="text-xs text-muted-foreground mt-1">PDF, PNG, JPG up to 10MB each</p>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <FileText className="h-4 w-4" />
            <span>0 files uploaded</span>
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <div className="flex gap-3 justify-end">
        <Button type="button" variant="outline" onClick={() => router.back()} className="border-border bg-transparent">
          Cancel
        </Button>
        <Button type="submit" className="bg-destructive hover:bg-destructive/90 text-primary-foreground">
          Submit Dispute
        </Button>
      </div>
    </form>
  )
}
