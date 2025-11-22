"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebaseClient";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const API_BASE_URL = "http://localhost:8080";

export default function RegisterPage() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState(""); // ยังไม่ส่งไป backend แต่เก็บไว้เผื่อใช้ทีหลัง
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // ---------- สมัครแบบปกติ (username/password) ----------
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (password !== confirmPassword) {
      setErrorMsg("รหัสผ่านทั้งสองช่องไม่ตรงกัน");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // backend ต้องการ firstName, lastName, phone, password, address
        body: JSON.stringify({
          firstName,
          lastName,
          phone,
          password,
          address: "", // ยังไม่มีฟิลด์ที่หน้าเว็บก็ส่งว่างไปก่อน
        }),
      });

      const text = await res.text();

      if (!res.ok) {
        if (text === "PHONE_ALREADY_USED") {
          setErrorMsg("เบอร์นี้ถูกใช้สมัครแล้ว");
        } else {
          setErrorMsg(text || "สมัครสมาชิกไม่สำเร็จ");
        }
        return;
      }

      const data = JSON.parse(text);
      setSuccessMsg(`สมัครสำเร็จ! customerId = ${data.customerId}`);


      setTimeout(() => {
        router.push("/login");
      }, 1000);
    } catch (err) {
      console.error(err);
      setErrorMsg("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้");
    } finally {
      setLoading(false);
    }
  }

  // ---------- สมัคร/ล็อกอินด้วย Google ----------
  async function handleGoogleSignUp() {
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    try {

      const result = await signInWithPopup(auth, googleProvider);


      const idToken = await result.user.getIdToken();


      const resp = await fetch(`${API_BASE_URL}/api/auth/firebase-login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({ idToken }), // ไม่ส่ง phone ก็ได้ ถ้
      });

      const text = await resp.text();

      if (!resp.ok) {
        setErrorMsg(text || "ไม่สามารถสมัคร/เข้าสู่ระบบด้วย Google ได้");
        return;
      }

      const data = JSON.parse(text);
      console.log("firebase-login success:", data);


      router.push("/");
    } catch (err) {
      console.error(err);
      setErrorMsg("ยกเลิกหรือไม่สามารถเชื่อมต่อ Google ได้");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-12 px-4 bg-muted/10">
        <div className="w-full max-w-md space-y-8">
          {/* Logo / Title */}
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold">SIGN UP TO DOFURNITUR</h1>
            <p className="text-sm text-muted-foreground">
              WELCOME TO DOFURNITURE
            </p>
          </div>

          {/* Sign Up Form */}
          <div className="bg-background rounded-lg p-8 shadow-sm border border-border space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">SIGN UP</h2>
              <p className="text-sm text-muted-foreground">
                You already have an account?{" "}
                <Link
                  href="/login"
                  className="text-foreground font-medium hover:underline"
                >
                  Sign in here
                </Link>
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstname">Your name</Label>
                  <Input
                    id="firstname"
                    type="text"
                    placeholder="First name"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastname">Last name</Label>
                  <Input
                    id="lastname"
                    type="text"
                    placeholder="Last name"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="Confirm password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>

              {errorMsg && (
                <p className="text-sm text-red-500 text-center">{errorMsg}</p>
              )}
              {successMsg && (
                <p className="text-sm text-green-600 text-center">
                  {successMsg}
                </p>
              )}

              <Button
                type="submit"
                className="w-full border-2 border-primary"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create an account"}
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
                onClick={handleGoogleSignUp}
                disabled={loading}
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
                Sign up with Google
              </Button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
