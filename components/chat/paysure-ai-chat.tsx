"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Bot, Send, X, Minimize2, Maximize2, AlertTriangle, Plus, Shield } from "lucide-react"
import { cn } from "@/lib/utils"

interface Milestone {
  id: string
  title: string
  description: string
  amount: number
  status: string
}

interface PaySureAIChatProps {
  projectId: string
  milestones: Milestone[]
  userType: "freelancer" | "client"
}

export function PaySureAIChat({ projectId, milestones, userType }: PaySureAIChatProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [input, setInput] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/paysure-ai" }),
    body: {
      projectId,
      milestones: milestones.map((m) => ({
        title: m.title,
        description: m.description,
        status: m.status,
      })),
      userType,
    },
  })

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || status !== "ready") return
    sendMessage({ text: input })
    setInput("")
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-primary hover:bg-primary/90 shadow-lg z-50"
      >
        <Bot className="h-6 w-6" />
      </Button>
    )
  }

  return (
    <Card
      className={cn(
        "fixed bottom-6 right-6 z-50 shadow-xl border-border bg-card transition-all duration-300",
        isMinimized ? "w-72 h-14" : "w-96 h-[500px]",
      )}
    >
      {/* Header */}
      <CardHeader className="p-3 border-b border-border bg-primary text-primary-foreground rounded-t-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">PaySure AI</CardTitle>
              {!isMinimized && <p className="text-xs opacity-80">Scope Guardian</p>}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-primary-foreground hover:bg-primary-foreground/20"
              onClick={() => setIsMinimized(!isMinimized)}
            >
              {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-primary-foreground hover:bg-primary-foreground/20"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {!isMinimized && (
        <CardContent className="p-0 flex flex-col h-[calc(100%-56px)]">
          {/* Messages */}
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {/* Welcome message */}
              {messages.length === 0 && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="bg-muted rounded-lg p-3 text-sm">
                      <p className="font-medium text-foreground mb-2">Hi! I'm PaySure AI, your Scope Guardian.</p>
                      <p className="text-muted-foreground">
                        I monitor project conversations to help prevent scope creep. If any requests fall outside the
                        agreed milestones, I'll flag them and help create micro-milestones for additional work.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {messages.map((message) => (
                <div key={message.id} className="flex gap-3">
                  {message.role === "assistant" ? (
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-medium text-secondary">You</span>
                    </div>
                  )}
                  <div className="flex-1">
                    {message.parts.map((part, index) => {
                      if (part.type === "text") {
                        // Check if this is a scope alert message
                        const isAlert = part.text.includes("SCOPE ALERT") || part.text.includes("outside the scope")

                        return (
                          <div key={index}>
                            {isAlert && (
                              <Badge
                                variant="outline"
                                className="mb-2 bg-amber-500/10 text-amber-600 border-amber-500/20"
                              >
                                <AlertTriangle className="h-3 w-3 mr-1" />
                                Scope Alert
                              </Badge>
                            )}
                            <div
                              className={cn(
                                "rounded-lg p-3 text-sm",
                                message.role === "assistant" ? "bg-muted" : "bg-primary text-primary-foreground",
                              )}
                            >
                              <p className="whitespace-pre-wrap">{part.text}</p>
                            </div>
                            {/* Show micro-milestone suggestion button */}
                            {isAlert && message.role === "assistant" && (
                              <Button
                                size="sm"
                                className="mt-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                              >
                                <Plus className="h-3 w-3 mr-1" />
                                Create Micro-Milestone
                              </Button>
                            )}
                          </div>
                        )
                      }
                      return null
                    })}
                  </div>
                </div>
              ))}

              {status === "streaming" && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-primary animate-pulse" />
                  </div>
                  <div className="bg-muted rounded-lg p-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce delay-100" />
                      <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-border">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-background"
                disabled={status !== "ready"}
              />
              <Button
                type="submit"
                size="icon"
                className="bg-primary hover:bg-primary/90"
                disabled={status !== "ready" || !input.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </CardContent>
      )}
    </Card>
  )
}
