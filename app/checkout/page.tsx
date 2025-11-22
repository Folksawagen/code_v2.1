import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, User, CreditCard, Package, CheckCircle2 } from 'lucide-react'
import Image from "next/image"

export default function CheckoutPage() {
  const cartItems = [
    { id: 1, name: "MORDERN BLACK STANDING METAL LIGHT", quantity: 1, price: 235.41, image: "modern standing lamp" },
    { id: 2, name: "MORDERN BLACK STANDING METAL LIGHT", quantity: 3, price: 35.73, image: "modern pendant light" },
    { id: 3, name: "MORDERN BLACK STANDING METAL LIGHT", quantity: 1, price: 352.41, image: "modern wall clock" }
  ]

  const subtotal = 1725.00
  const shipping = 0
  const discount = 125.00
  const total = subtotal - discount + shipping

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-border -z-10"></div>
            <div className="absolute top-5 left-0 w-2/3 h-0.5 bg-foreground -z-10"></div>
            
            {[
              { icon: ShoppingCart, label: "CART", active: true },
              { icon: User, label: "CUSTOMER INFORMATION", active: true },
              { icon: CreditCard, label: "SHIPPING & PAYMENT", active: true },
              { icon: CheckCircle2, label: "REVIEW", active: false }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                  step.active ? 'bg-foreground text-background' : 'bg-background border-2 border-border'
                }`}>
                  <step.icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-center max-w-[100px] hidden md:block">
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Customer Information */}
            <div className="bg-card rounded-lg border border-border p-6 space-y-6">
              <h2 className="text-2xl font-bold">YOUR INFORMATION</h2>
              <p className="text-sm text-muted-foreground">Add your name, phone number and address.</p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Your first name</Label>
                  <Input id="firstName" placeholder="First name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Your last name</Label>
                  <Input id="lastName" placeholder="Last name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Your email</Label>
                  <Input id="email" type="email" placeholder="Email" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone number</Label>
                  <Input id="phone" type="tel" placeholder="Phone" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input id="country" placeholder="Country" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">ZIP Code</Label>
                  <Input id="zip" placeholder="ZIP" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="address">Address details</Label>
                  <Input id="address" placeholder="Street address" />
                </div>
              </div>
            </div>

            {/* Shipping Method */}
            <div className="bg-card rounded-lg border border-border p-6 space-y-6">
              <h2 className="text-2xl font-bold">SHIPPING SERVICE</h2>
              <p className="text-sm text-muted-foreground">Choose one best shipping service across you needis.</p>
              
              <RadioGroup defaultValue="dhl" className="space-y-3">
                {[
                  { id: "dhl", name: "DHL Express", time: "Estimated delivery time: Jul 22 - Aug 03", price: "Free shipping", selected: true },
                  { id: "fedex", name: "FedEx", time: "Estimated delivery time: Jul 22 - Aug 03", price: "$25.00" },
                  { id: "express", name: "Express Expedition", time: "Estimated delivery time: Jul 22 - Aug 03", price: "$35.00" },
                  { id: "jne", name: "JNE Express", time: "Estimated delivery time: Jul 22 - Aug 03", price: "$35.00" },
                  { id: "pos", name: "POS Indonesia", time: "Estimated delivery time: Jul 22 - Aug 03", price: "$35.00" }
                ].map((method) => (
                  <div key={method.id} className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                    method.selected ? 'border-foreground bg-foreground/5' : 'border-border'
                  }`}>
                    <div className="flex items-center gap-4">
                      <RadioGroupItem value={method.id} id={method.id} />
                      <div>
                        <label htmlFor={method.id} className="font-semibold cursor-pointer">
                          {method.name}
                        </label>
                        <p className="text-xs text-muted-foreground">{method.time}</p>
                      </div>
                    </div>
                    <div className="font-semibold">{method.price}</div>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Payment Method */}
            <div className="bg-card rounded-lg border border-border p-6 space-y-6">
              <h2 className="text-2xl font-bold">PAYMENT METHOD</h2>
              <p className="text-sm text-muted-foreground">Choose ideal which you used for your transaction.</p>
              
              <RadioGroup defaultValue="credit" className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-lg border-2 border-foreground bg-foreground/5">
                  <div className="flex items-center gap-4">
                    <RadioGroupItem value="credit" id="credit" />
                    <div>
                      <label htmlFor="credit" className="font-semibold cursor-pointer flex items-center gap-2">
                        Credit Card
                        <span className="text-xs text-muted-foreground">(Visa, Mastercard)</span>
                      </label>
                      <p className="text-xs text-muted-foreground">
                        Securely link your credit card and pay faster. We use accept Visa Mastercard.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border-2 border-border">
                  <div className="flex items-center gap-4">
                    <RadioGroupItem value="paypal" id="paypal" />
                    <div>
                      <label htmlFor="paypal" className="font-semibold cursor-pointer">
                        Paypal
                      </label>
                      <p className="text-xs text-muted-foreground">
                        Securely link your paypal account. We will process your payment.
                      </p>
                    </div>
                  </div>
                </div>
              </RadioGroup>

              <div className="space-y-4 pt-4">
                <h3 className="font-semibold">Provide your information</h3>
                <div className="grid gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="cardNumber">Card number</Label>
                      <Input id="cardNumber" placeholder="0000 0000 0000 0000" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="month">Month</Label>
                      <Input id="month" placeholder="MM" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="year">Year</Label>
                      <Input id="year" placeholder="YYYY" />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" placeholder="123" maxLength={3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg border border-border p-6 space-y-6 sticky top-24">
              <h2 className="text-2xl font-bold">YOUR ORDER</h2>
              <p className="text-sm text-muted-foreground">Review all the products you want to buy</p>

              <div className="space-y-4">
                {cartItems.map((item) => (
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
                  <span className="text-muted-foreground">Discount 10%</span>
                  <span className="font-semibold text-destructive">-${discount.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Price</span>
                  <span className="text-destructive">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Input placeholder="Write your notes here..." className="h-20" />
                <Button className="w-full" size="lg">
                  REVIEW YOUR ORDER
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
