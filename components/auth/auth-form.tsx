 "use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Shield, Briefcase, Users, Eye, EyeOff, Mail, Lock, User, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface AuthFormProps {
  mode: "login" | "signup"
}

export function AuthForm({ mode }: AuthFormProps) {
  const searchParams = useSearchParams()
  const defaultType = searchParams.get("type") || "freelancer"
  const [userType, setUserType] = useState<"freelancer" | "client">(defaultType === "client" ? "client" : "freelancer")
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    companyName: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", { mode, userType, formData })
  }

  const isLogin = mode === "login"

  return (
    <div className="min-h-screen bg-dark flex flex-col">
      {/* Header */}
      <header className="py-6 px-6">
        <Link href="/" className="flex items-center gap-2 w-fit">
          <Shield className="h-8 w-8 text-secondary" />
          <span className="text-2xl font-bold text-dark-foreground">PaySure</span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <Card className="w-full max-w-md bg-card border-border shadow-xl">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl font-bold text-foreground">
              {isLogin ? "Welcome Back" : "Create Your Account"}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {isLogin
                ? "Sign in to manage your projects and payments"
                : "Join PaySure for secure milestone-based payments"}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-4">
            {/* User Type Tabs */}
            <Tabs value={userType} onValueChange={(v) => setUserType(v as "freelancer" | "client")} className="mb-6">
              <TabsList className="grid w-full grid-cols-2 bg-muted">
                <TabsTrigger
                  value="freelancer"
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Briefcase className="h-4 w-4 mr-2" />
                  Freelancer
                </TabsTrigger>
                <TabsTrigger
                  value="client"
                  className="data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground"
                >
                  <Users className="h-4 w-4 mr-2" />
                  Client
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name - Signup Only */}
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-foreground">
                    Full Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="John Doe"
                      className="pl-10 bg-background border-input focus:ring-primary"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                    />
                  </div>
                </div>
              )}

              {/* Company Name - Client Signup Only */}
              {!isLogin && userType === "client" && (
                <div className="space-y-2">
                  <Label htmlFor="companyName" className="text-foreground">
                    Company Name
                  </Label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="companyName"
                      type="text"
                      placeholder="Acme Inc."
                      className="pl-10 bg-background border-input focus:ring-primary"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="pl-10 bg-background border-input focus:ring-primary"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-foreground">
                    Password
                  </Label>
                  {isLogin && (
                    <Link href="/forgot-password" className="text-sm text-primary hover:text-primary/80">
                      Forgot password?
                    </Link>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="pl-10 pr-10 bg-background border-input focus:ring-primary"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className={`w-full ${
                  userType === "freelancer" ? "bg-primary hover:bg-primary/90" : "bg-secondary hover:bg-secondary/90"
                } text-primary-foreground`}
              >
                {isLogin ? "Sign In" : "Create Account"}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex flex-col gap-4 pt-0">
            <div className="relative w-full">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  {isLogin ? "New to PaySure?" : "Already have an account?"}
                </span>
              </div>
            </div>
            <Link href={isLogin ? "/signup" : "/login"} className="w-full">
              <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted bg-transparent">
                {isLogin ? "Create an Account" : "Sign In Instead"}
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </main>

      {/* Footer */}
      <footer className="py-4 px-6 text-center">
        <p className="text-sm text-dark-foreground/60">© 2026 PaySure. Secure payments for freelancers & clients.</p>
      </footer>
    </div>
  )
}
