"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, Copy, Check, ExternalLink, Code, Link2, ImageIcon } from "lucide-react"

interface ShareableBadgeProps {
  userId: string
  type: "freelancer" | "client"
  score: number
  userName: string
}

export function ShareableBadge({ userId, type, score, userName }: ShareableBadgeProps) {
  const [copied, setCopied] = useState<string | null>(null)

  const badgeUrl = `https://paysure.app/verify/${userId}`
  const embedCode = `<a href="${badgeUrl}" target="_blank" rel="noopener"><img src="https://paysure.app/badge/${userId}.svg" alt="PaySure Verified ${type === "freelancer" ? "Freelancer" : "Payer"}" /></a>`
  const linkedInUrl = `https://paysure.app/badge/${userId}/linkedin`

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  const getTier = (score: number) => {
    if (score >= 95) return "Platinum"
    if (score >= 85) return "Gold"
    if (score >= 70) return "Silver"
    return "Bronze"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-[#1d546d]" />
          Share Your Trust Badge
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Badge Preview */}
        <div className="flex justify-center">
          <div className="bg-gradient-to-r from-[#1d546d] to-[#5f9598] p-4 rounded-xl text-white inline-flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-full">
              <Shield className="h-8 w-8" />
            </div>
            <div className="border-l border-white/30 pl-3">
              <p className="text-xs opacity-80">PaySure Verified</p>
              <p className="font-bold text-lg">{userName}</p>
              <p className="text-sm">
                {getTier(score)} {type === "freelancer" ? "Deliverer" : "Payer"} • {score}%
              </p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="link" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="link" className="gap-2">
              <Link2 className="h-4 w-4" />
              Link
            </TabsTrigger>
            <TabsTrigger value="embed" className="gap-2">
              <Code className="h-4 w-4" />
              Embed
            </TabsTrigger>
            <TabsTrigger value="image" className="gap-2">
              <ImageIcon className="h-4 w-4" />
              Image
            </TabsTrigger>
          </TabsList>

          <TabsContent value="link" className="space-y-3">
            <p className="text-sm text-muted-foreground">Share this link on LinkedIn, Twitter, or your portfolio</p>
            <div className="flex gap-2">
              <Input value={badgeUrl} readOnly className="flex-1" />
              <Button variant="outline" size="icon" onClick={() => handleCopy(badgeUrl, "link")}>
                {copied === "link" ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
            <Button variant="outline" className="w-full gap-2 bg-transparent" asChild>
              <a href={linkedInUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                Add to LinkedIn Profile
              </a>
            </Button>
          </TabsContent>

          <TabsContent value="embed" className="space-y-3">
            <p className="text-sm text-muted-foreground">Add this code to your website or portfolio</p>
            <div className="relative">
              <pre className="bg-muted p-3 rounded-lg text-xs overflow-x-auto">
                <code>{embedCode}</code>
              </pre>
              <Button
                variant="outline"
                size="icon"
                className="absolute top-2 right-2 bg-transparent"
                onClick={() => handleCopy(embedCode, "embed")}
              >
                {copied === "embed" ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="image" className="space-y-3">
            <p className="text-sm text-muted-foreground">Download your badge as an image</p>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="gap-2 bg-transparent">
                <ImageIcon className="h-4 w-4" />
                PNG (Light)
              </Button>
              <Button variant="outline" className="gap-2 bg-transparent">
                <ImageIcon className="h-4 w-4" />
                PNG (Dark)
              </Button>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Code className="h-4 w-4" />
                SVG
              </Button>
              <Button variant="outline" className="gap-2 bg-transparent">
                <ImageIcon className="h-4 w-4" />
                PDF
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        <div className="bg-muted/50 p-3 rounded-lg">
          <p className="text-xs text-muted-foreground text-center">
            Anyone with this link can verify your PaySure trust score. Your score updates automatically as you complete
            more projects.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
