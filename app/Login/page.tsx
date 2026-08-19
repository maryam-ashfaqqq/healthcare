"use client"
import { Heart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { FormEvent } from "react"
export default function LoginPage() {
  const router = useRouter()

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    router.push("/patient-dashboard")
  }

  return (
    <main className="h-screen overflow-hidden bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl h-[90vh] max-h-[650px] bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* LEFT IMAGE */}
        <div className="relative hidden md:block h-full">
          <Image
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80"
            alt="Banner"
            fill
            sizes="50vw"
            priority
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-black/20" />

          <div className="absolute bottom-8 left-8 right-8 text-white">
            <h2 className="text-2xl font-bold">Your Health, Our Priority</h2>

            <p className="text-sm mt-2 text-white/90">
              Manage your appointments, prescriptions and health records easily.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="h-full flex items-center justify-center px-6 sm:px-10">
          {/* SMALL LOGIN BOX */}
          <div className="w-full max-w-sm bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
            {/* Heading */}
            <div className="text-center mb-6">
              <div className="flex items-center gap-2">
                <Heart className="w-8 h-8 text-[#00AEEF] fill-[#00AEEF]" />
                <h1 className="text-xl font-bold text-cyan-600">
                  AZINA HEALTH
                </h1>
              </div>
              <h2 className="text-xl font-semibold text-gray-800 mt-3">
                Login to Account
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Welcome back! Please enter your details.
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleLogin} className="space-y-3">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium text-gray-700 mb-1"
                >
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  autoComplete="username"
                  className="w-full h-10 border border-gray-300 rounded-md px-3 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-400"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-medium text-gray-700 mb-1"
                >
                  Password
                </label>

                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full h-10 border border-gray-300 rounded-md px-3 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-400"
                  required
                />
              </div>

              {/* Remember + Forgot */}
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-gray-500">
                  <input type="checkbox" className="w-3.5 h-3.5" />
                  Remember me
                </label>

                <button
                  type="button"
                  className="text-cyan-600 hover:text-cyan-700"
                >
                  Forgot Password?
                </button>
              </div>

              {/* LOGIN */}
              <button
                type="submit"
                className="w-full h-10 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-semibold rounded-md transition"
              >
                Login to Account
              </button>

              {/* DIVIDER */}
              <div className="flex items-center gap-3 py-1">
                <div className="flex-1 h-px bg-gray-200" />

                <span className="text-[10px] text-gray-400">
                  OR CONTINUE WITH
                </span>

                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {/* SOCIAL BUTTONS */}
              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  className="w-9 h-9 border border-gray-200 rounded-full text-sm hover:bg-gray-50"
                >
                  
                </button>

                <button
                  type="button"
                  className="w-10 h-10 rounded-full border border-gray-200 hover:bg-gray-50 font-semibold"
                >
                  G
                </button>

                <button
                  type="button"
                  className="w-10 h-10 rounded-full border border-gray-200 hover:bg-gray-50 font-semibold text-blue-600"
                >
                  f
                </button>
              </div>

              {/* CREATE ACCOUNT */}
              <p className="text-center text-xs text-gray-500 pt-1">
                Don't have an account?{" "}
                <Link
                  href="/Create-Account"
                  type="button"
                  className="text-cyan-600 font-semibold"
                >
                  Create One
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}
