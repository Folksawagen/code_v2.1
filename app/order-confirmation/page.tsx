import Link from "next/link"
import { CheckCircle2, Package, Truck, Home } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AnimatedSection } from "@/components/animated-section"

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-16">
        <AnimatedSection>
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="flex justify-center">
              <div className="h-24 w-24 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-400" />
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-bold">Order Confirmed!</h1>
              <p className="text-xl text-muted-foreground">
                Thank you for your purchase
              </p>
            </div>

            <div className="bg-muted/30 rounded-lg p-6 space-y-3">
              <p className="text-sm text-muted-foreground">Order Number</p>
              <p className="text-2xl font-bold">#DO-2024-{Math.floor(Math.random() * 10000)}</p>
              <p className="text-sm text-muted-foreground">
                We've sent a confirmation email to your address
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 py-8">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Package className="h-6 w-6" />
                </div>
                <h3 className="font-semibold">Processing</h3>
                <p className="text-sm text-muted-foreground">We're preparing your order</p>
              </div>
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Truck className="h-6 w-6" />
                </div>
                <h3 className="font-semibold">Shipping</h3>
                <p className="text-sm text-muted-foreground">Est. delivery in 5-7 days</p>
              </div>
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Home className="h-6 w-6" />
                </div>
                <h3 className="font-semibold">Delivered</h3>
                <p className="text-sm text-muted-foreground">Right to your door</p>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/tracking">Track Order</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/shop">Continue Shopping</Link>
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>

      <Footer />
    </div>
  )
}
