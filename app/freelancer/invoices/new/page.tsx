import { DashboardHeader } from "@/components/layout/dashboard-header"
import { CreateInvoiceForm } from "@/components/invoice/create-invoice-form"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Create Invoice - PaySure",
  description: "Create a new milestone-based invoice for your project",
}

export default function NewInvoicePage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userType="freelancer" userName="John Doe" />

      <main className="container mx-auto px-6 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Back Button */}
          <Link href="/freelancer/invoices">
            <Button variant="ghost" className="mb-6 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Invoices
            </Button>
          </Link>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">Create New Invoice</h1>
            <p className="text-muted-foreground mt-1">Set up milestone-based payments for your project</p>
          </div>

          {/* Form */}
          <CreateInvoiceForm />
        </div>
      </main>
    </div>
  )
}
