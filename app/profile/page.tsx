import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Package, MapPin, CreditCard, Bell, Shield } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"

export default function ProfilePage() {
  const recentOrders = [
    { 
      id: "ORD-2024-001", 
      date: "Jan 15, 2024", 
      status: "Delivered", 
      total: 1600.00,
      items: 3 
    },
    { 
      id: "ORD-2024-002", 
      date: "Jan 10, 2024", 
      status: "In Transit", 
      total: 2350.50,
      items: 2 
    },
    { 
      id: "ORD-2024-003", 
      date: "Dec 28, 2023", 
      status: "Delivered", 
      total: 890.00,
      items: 1 
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">My Account</h1>

          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
              <TabsTrigger value="addresses">Addresses</TabsTrigger>
              <TabsTrigger value="payment">Payment</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex flex-col items-center gap-4">
                    <div className="h-32 w-32 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                      <User className="h-16 w-16 text-muted-foreground" />
                    </div>
                    <Button variant="outline" size="sm">Change Photo</Button>
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" defaultValue="John" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" defaultValue="Doe" />
                      </div>
                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" defaultValue="john.doe@example.com" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" type="tel" defaultValue="+1 234 567 8900" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="birthdate">Birth Date</Label>
                        <Input id="birthdate" type="date" defaultValue="1990-01-01" />
                      </div>
                    </div>
                    <Button>Save Changes</Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Orders Tab */}
            <TabsContent value="orders" className="space-y-6">
              <div className="bg-card rounded-lg border border-border p-6">
                <h2 className="text-xl font-bold mb-6">Recent Orders</h2>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div 
                      key={order.id} 
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border rounded-lg gap-4"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Package className="h-5 w-5 text-muted-foreground" />
                          <span className="font-semibold">{order.id}</span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            order.status === 'Delivered' 
                              ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' 
                              : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {order.date} • {order.items} item{order.items > 1 ? 's' : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Total</p>
                          <p className="text-lg font-bold">${order.total.toFixed(2)}</p>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/tracking`}>Track</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Addresses Tab */}
            <TabsContent value="addresses" className="space-y-6">
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Saved Addresses</h2>
                  <Button>Add New Address</Button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { 
                      label: "Home", 
                      address: "2972 Westheimer Rd. Santa Ana, Illinois 85486",
                      isDefault: true 
                    },
                    { 
                      label: "Office", 
                      address: "1234 Business Ave. New York, NY 10001",
                      isDefault: false 
                    }
                  ].map((address, i) => (
                    <div 
                      key={i} 
                      className="p-4 border border-border rounded-lg space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="font-semibold">{address.label}</span>
                        </div>
                        {address.isDefault && (
                          <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{address.address}</p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="ghost" size="sm">Remove</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Payment Tab */}
            <TabsContent value="payment" className="space-y-6">
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Payment Methods</h2>
                  <Button>Add New Card</Button>
                </div>
                <div className="space-y-4">
                  {[
                    { type: "Visa", last4: "4242", expiry: "12/25", isDefault: true },
                    { type: "Mastercard", last4: "5555", expiry: "08/26", isDefault: false }
                  ].map((card, i) => (
                    <div 
                      key={i} 
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <CreditCard className="h-8 w-8 text-muted-foreground" />
                        <div>
                          <p className="font-semibold">{card.type} •••• {card.last4}</p>
                          <p className="text-sm text-muted-foreground">Expires {card.expiry}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {card.isDefault && (
                          <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                            Default
                          </span>
                        )}
                        <Button variant="outline" size="sm">Edit</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <div className="bg-card rounded-lg border border-border p-6 space-y-6">
                <h2 className="text-xl font-bold">Notification Preferences</h2>
                {[
                  { title: "Order Updates", description: "Receive updates about your orders" },
                  { title: "Promotions", description: "Get notified about sales and special offers" },
                  { title: "New Products", description: "Be the first to know about new arrivals" },
                  { title: "Newsletter", description: "Weekly newsletter with tips and trends" }
                ].map((pref, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-start gap-3">
                      <Bell className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-semibold">{pref.title}</p>
                        <p className="text-sm text-muted-foreground">{pref.description}</p>
                      </div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>
                ))}
                <Button>Save Preferences</Button>
              </div>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              <div className="bg-card rounded-lg border border-border p-6 space-y-6">
                <h2 className="text-xl font-bold">Change Password</h2>
                <div className="space-y-4 max-w-md">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input id="currentPassword" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input id="newPassword" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input id="confirmPassword" type="password" />
                  </div>
                  <Button>Update Password</Button>
                </div>

                <Separator />

                <div>
                  <h3 className="font-bold mb-4">Two-Factor Authentication</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Add an extra layer of security to your account
                  </p>
                  <Button variant="outline">Enable 2FA</Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  )
}
