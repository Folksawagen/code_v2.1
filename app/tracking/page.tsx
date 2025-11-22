import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Package, MapPin, Truck, CheckCircle2, Clock } from 'lucide-react'
import Image from "next/image"

export default function TrackingPage() {
  const orderItems = [
    { id: 1, name: "MORDERN BLACK STANDING METAL LIGHT", quantity: 1, price: 235.41, image: "modern standing lamp" },
    { id: 2, name: "MORDERN BLACK STANDING METAL LIGHT", quantity: 3, price: 35.73, image: "modern pendant light" },
    { id: 3, name: "MORDERN BLACK STANDING METAL LIGHT", quantity: 1, price: 352.41, image: "modern wall clock" }
  ]

  const trackingSteps = [
    {
      status: "Order confirmed by Seller & Furnitur system",
      date: "16 Jul 2020 - 08:00 PM",
      completed: true
    },
    {
      status: "Package received on DHL New York city",
      date: "16 Jul 2020 - 08:00 PM",
      completed: true
    },
    {
      status: "Package send from DHL New York city",
      date: "16 Jul 2020 - 08:00 PM",
      completed: true
    },
    {
      status: "Package arrive on DHL Washington DC",
      date: "16 Jul 2020 - 08:00 PM",
      completed: true
    },
    {
      status: "Package will send to your home by our courier (James)",
      date: "16 Jul 2020 - 08:00 PM",
      completed: false,
      current: true
    }
  ]

  const subtotal = 1725.00
  const discount = 125.00
  const total = subtotal - discount

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">ORDER TRACKING</h1>
            <p className="text-sm text-muted-foreground">REVIEW YOUR ORDER AND UPDATE SHIPPING PROCESS</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Tracking Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Address */}
              <div className="bg-card rounded-lg border border-border p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <h2 className="font-bold mb-2">SHIPPING IN</h2>
                    <p className="text-sm text-muted-foreground">
                      WE sent to 2972 Westheimer Rd. Santa Ana, Illinois 85486.
                    </p>
                  </div>
                </div>
              </div>

              {/* Tracking Timeline */}
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="space-y-6">
                  {trackingSteps.map((step, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                          step.completed ? 'bg-foreground text-background' : 
                          step.current ? 'bg-foreground text-background' : 
                          'bg-muted text-muted-foreground'
                        }`}>
                          {step.completed ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : (
                            <Clock className="h-5 w-5" />
                          )}
                        </div>
                        {i < trackingSteps.length - 1 && (
                          <div className={`w-0.5 flex-1 my-2 ${
                            step.completed ? 'bg-foreground' : 'bg-border'
                          }`} style={{ minHeight: '40px' }}></div>
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <p className={`font-semibold text-sm ${step.current ? 'text-foreground' : ''}`}>
                          {step.status}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{step.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Support */}
              <div className="bg-card rounded-lg border border-border p-6 text-center space-y-4">
                <p className="text-sm font-medium">Have been trouble on your package?</p>
                <p className="text-xs text-muted-foreground">You can call us. We can help solve your problem</p>
                <Button variant="outline">Support me</Button>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg border border-border p-6 space-y-6 sticky top-24">
                <h2 className="text-2xl font-bold">YOUR ORDER</h2>
                <p className="text-sm text-muted-foreground">Review all the products you want to buy</p>

                <div className="space-y-4">
                  {orderItems.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-16 h-16 bg-muted rounded flex items-center justify-center shrink-0">
                        <Image
                          src={`/.jpg?height=64&width=64&query=${item.image}`}
                          alt={item.name}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover rounded"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold line-clamp-2">{item.name}</h3>
                        <p className="text-xs text-muted-foreground">{item.quantity} Item{item.quantity > 1 ? 's' : ''}</p>
                        <p className="text-sm font-bold">${item.price.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-semibold">-</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Discount 10%</span>
                    <span className="font-semibold text-destructive">-${discount.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Price</span>
                    <span className="text-destructive">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
