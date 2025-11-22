"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";

import { auth, googleProvider } from "@/lib/firebaseClient";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export default function LoginPage() {
  const router = useRouter();

  // สำหรับ login ปกติ
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [password, setPassword] = useState("");

  // สำหรับแสดง error / loading
  const [error, setError] = useState<string | null>(null);
  const [loadingNormal, setLoadingNormal] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);

  // ========== LOGIN ปกติ ==========
  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!phoneOrEmail || !password) {
      setError("กรุณากรอกเบอร์โทรและรหัสผ่าน");
      return;
    }

    try {
      setLoadingNormal(true);

      // ตอนนี้ backend ใช้ phone อย่างเดียว
      const body = {
        phone: phoneOrEmail,
        password: password,
      };

      const resp = await fetch("http://localhost:8080/api/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!resp.ok) {
        const msg = await resp.text();
        if (resp.status === 401) {
          setError(msg || "เบอร์โทรหรือรหัสผ่านไม่ถูกต้อง");
        } else if (resp.status === 403) {
          setError("บัญชีนี้ถูกระงับการใช้งาน");
        } else {
          setError(msg || "ไม่สามารถเข้าสู่ระบบได้");
        }
        return;
      }

      const data = await resp.json();
      console.log("Sign in success:", data);

      // TODO: เก็บข้อมูล user ไว้ที่ state/global store ตามที่ต้องการ
      // แล้ว redirect ไปหน้า home หรือหน้า profile
      router.push("/");
    } catch (err) {
      console.error(err);
      setError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้");
    } finally {
      setLoadingNormal(false);
    }
  }

  // ========== LOGIN ด้วย GOOGLE (Firebase) ==========
  async function handleGoogleSignIn() {
    try {
      setError(null);
      setLoadingGoogle(true);

      // 1) popup ให้ user เลือกบัญชี Google
      const result = await signInWithPopup(auth, googleProvider);

      // 2) ขอ idToken จาก Firebase
      const idToken = await result.user.getIdToken();

      // 3) ส่ง idToken ไปให้ backend ตรวจสอบ + สร้าง/หา customer ใน DB
      const resp = await fetch("http://localhost:8080/api/auth/firebase-login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idToken }),
      });

      if (!resp.ok) {
        const msg = await resp.text();
        setError(msg || "Firebase login failed");
        return;
      }

      const data = await resp.json();
      console.log("Firebase login success:", data);

      // TODO: เก็บข้อมูล user แล้ว redirect
      router.push("/");
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "ไม่สามารถเข้าสู่ระบบด้วย Google ได้");
    } finally {
      setLoadingGoogle(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-12 px-4 bg-muted/10">
        <div className="w-full max-w-md space-y-8">
          {/* Logo */}
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold">SIGN IN TO DOFURNITUR</h1>
            <div className="flex items-center justify-center gap-2">
              <div className="flex flex-col">
                <div className="flex gap-0.5">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex flex-col gap-0.5">
                      {[...Array(3)].map((_, j) => (
                        <div key={j} className="h-1.5 w-2 bg-foreground" />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold leading-tight">
                  DOFurniture®
                </span>
                <span className="text-[10px] tracking-widest">
                  WWW.DOFURNITURE.COM
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              WELCOME TO DOFURNITURE
            </p>
          </div>

          {/* Sign In Form */}
          <div className="bg-background rounded-lg p-8 shadow-sm border border-border space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">SIGN IN</h2>
              <p className="text-sm text-muted-foreground">
                You don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="text-foreground font-medium hover:underline"
                >
                  Sign up here
                </Link>
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                {/* ตอนนี้หลังบ้านใช้ phone อย่างเดียว */}
                <Label htmlFor="phone">Phone number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <Link
                  href="/forgot-password"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Forgot Password
                </Link>
              </div>

              {/* แสดง error ถ้ามี */}
              {error && (
                <p className="text-center text-sm text-red-500">{error}</p>
              )}

              <Button
                type="submit"
                className="w-full border-2 border-primary"
                disabled={loadingNormal || loadingGoogle}
              >
                {loadingNormal ? "Signing in..." : "SIGN IN"}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={handleGoogleSignIn}
                disabled={loadingNormal || loadingGoogle}
              >
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                {loadingGoogle ? "Signing in..." : "Sign in with Google"}
              </Button>
            </form>
          </div>
        </div>
      </main>

      {/* Why Choose Us */}
      <section className="py-12 bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-2xl font-bold mb-8">
            WHY CHOOSE US?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "GLOBAL DELIVERY",
                description:
                  "Experience Hassle-Free Shipping and Seamless Global Connectivity with Our Reliable and Efficient Delivery Service",
              },
              {
                title: "FREE SHIPPING",
                description:
                  "Shop to Your Heart's Content Without Worrying About Shipping Costs: Our Free Shipping Service Delivers Your Purchases",
              },
              {
                title: "24/7 SUPPORTING",
                description:
                  "Shop with Confidence, Anytime, Anywhere: Our Free Shipping Service Comes with 24/7 Support",
              },
              {
                title: "DAILY EMAIL",
                description:
                  "Stay Up-to-Date with Your Orders: Enjoy the Convenience of Daily Email Updates with Our Free Shipping Service",
              },
              {
                title: "EASY PAYMENT",
                description:
                  "Shop and Pay with Ease: Our Free Shipping Service Paired with Our Effortless Payment Options",
              },
              {
                title: "MONTHLY VOUCHER",
                description:
                  "Shop Smarter, Not Harder: Our Service Rewards Your Loyalty with Monthly Vouchers",
              },
            ].map((feature, i) => (
              <div key={i} className="text-center space-y-3">
                <div className="flex justify-center">
                  <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                    <div className="h-6 w-6 bg-foreground rounded-full" />
                  </div>
                </div>
                <h3 className="font-bold text-sm">{feature.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
