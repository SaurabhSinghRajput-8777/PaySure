"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Shield, Bell, LogOut, Menu, X, User, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"
import { TrustScoreBadge } from "@/components/trust/trust-score-badge"

interface DashboardHeaderProps {
  userType: "freelancer" | "client" | "agency"
  userName: string
}

export function DashboardHeader({ userType, userName }: DashboardHeaderProps) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const freelancerLinks = [
    { href: "/freelancer/dashboard", label: "Dashboard" },
    { href: "/freelancer/projects", label: "Projects" },
    { href: "/freelancer/invoices", label: "Invoices" },
    { href: "/freelancer/wallet", label: "Wallet" },
  ]

  const clientLinks = [
    { href: "/client/dashboard", label: "Dashboard" },
    { href: "/client/projects", label: "Projects" },
    { href: "/client/payments", label: "Payments" },
    { href: "/client/wallet", label: "Escrow" },
  ]

  const agencyLinks = [
    { href: "/agency/dashboard", label: "Dashboard" },
    { href: "/agency/projects", label: "Projects" },
    { href: "/agency/subcontractors", label: "Subcontractors" },
    { href: "/agency/payments", label: "Payments" },
    { href: "/agency/wallet", label: "Wallet" },
  ]

  const links = userType === "freelancer" ? freelancerLinks : userType === "agency" ? agencyLinks : clientLinks

  const profileLink =
    userType === "freelancer" ? "/freelancer/profile" : userType === "agency" ? "/agency/profile" : "/client/profile"

  return (
    <header className="bg-dark text-dark-foreground sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-secondary" />
              <span className="text-xl font-bold">PaySure</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => (
                <Link key={link.href} href={link.href}>
                  <Button
                    variant="ghost"
                    className={`text-dark-foreground hover:bg-primary hover:text-dark-foreground ${
                      pathname === link.href ? "bg-primary" : ""
                    }`}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <TrustScoreBadge
                type={userType === "client" ? "client" : "freelancer"}
                score={userType === "client" ? 92 : 95}
                totalProjects={userType === "client" ? 30 : 50}
                verifiedSince="2023"
                compact
              />
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="text-dark-foreground hover:bg-primary relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full" />
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 hover:bg-primary">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/diverse-avatars.png" />
                    <AvatarFallback className="bg-secondary text-secondary-foreground">
                      {userName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline text-dark-foreground">{userName}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link href={profileLink} className="flex items-center cursor-pointer">
                    <User className="h-4 w-4 mr-2" />
                    My Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={profileLink} className="flex items-center cursor-pointer">
                    <Award className="h-4 w-4 mr-2" />
                    Trust Score
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Account Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-dark-foreground hover:bg-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-primary pt-4">
            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start text-dark-foreground hover:bg-primary ${
                      pathname === link.href ? "bg-primary" : ""
                    }`}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
              <Link href={profileLink} onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-dark-foreground hover:bg-primary">
                  My Profile & Trust Score
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
