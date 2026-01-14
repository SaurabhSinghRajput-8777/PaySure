import Link from "next/link"
import { Shield, Users, Briefcase, ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-dark text-dark-foreground">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-secondary" />
            <span className="text-2xl font-bold">PaySure</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-dark-foreground hover:text-secondary hover:bg-primary">
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">Get Started</Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-dark text-dark-foreground py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Secure Milestone-Based Payments for <span className="text-secondary">Freelancers</span> &{" "}
              <span className="text-secondary">Clients</span>
            </h1>
            <p className="text-lg md:text-xl text-dark-foreground/70 mb-8 leading-relaxed">
              PaySure holds payments in escrow until work is completed and approved. Build trust, eliminate disputes,
              and get paid on time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup?type=freelancer">
                <Button
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground w-full sm:w-auto"
                >
                  <Briefcase className="mr-2 h-5 w-5" />
                  I'm a Freelancer
                </Button>
              </Link>
              <Link href="/signup?type=client">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-dark-foreground text-dark-foreground hover:bg-primary hover:text-dark-foreground w-full sm:w-auto bg-transparent"
                >
                  <Users className="mr-2 h-5 w-5" />
                  I'm a Client
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Why Choose PaySure?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Milestone Payments",
                description: "Break projects into milestones and release payments only when work is approved.",
                icon: CheckCircle2,
              },
              {
                title: "Dual Approval System",
                description: "Both freelancer and client must approve before funds are released.",
                icon: Users,
              },
              {
                title: "Secure Escrow",
                description: "Your money is safely held until project milestones are completed.",
                icon: Shield,
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl shadow-sm border border-border hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4 text-primary-foreground">Ready to Get Started?</h2>
          <p className="text-lg mb-8 text-primary-foreground/80 max-w-2xl mx-auto">
            Join thousands of freelancers and clients who trust PaySure for secure, transparent project payments.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              Create Free Account
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-dark-foreground py-8">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-6 w-6 text-secondary" />
            <span className="text-xl font-bold">PaySure</span>
          </div>
          <p className="text-dark-foreground/60 text-sm">© 2026 PaySure. Secure payments for the gig economy.</p>
        </div>
      </footer>
    </div>
  )
}
