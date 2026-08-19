"use client"
import { Heart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { type FormEvent, useState } from "react"
export default function CreateAccountPage() {
  const [error, setError] = useState("")
  const router = useRouter()

  const handleCreateAccount = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = e.currentTarget
    const password = form.password.value
    const confirmPassword = form.confirmPassword.value

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    setError("")

    router.push("/patient-dashboard")
  }

  return (
    <main className="h-screen overflow-hidden bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl h-[115vh] max-h-[650px] bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Image */}
        <div className="relative hidden md:block h-full ">
          <Image
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80"
            alt="Banner"
            fill
            sizes="50vw"
            loading="eager"
            priority
            className="h-full w-full object-cover absolute inset-0"
          />
        </div>

        {/* Right Form */}
        <div className="h-full flex items-center justify-center px-6 sm:px-10">
          {/* SMALL LOGIN BOX */}
          <div className="w-full max-w-sm bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
            {/* Heading */}
            <div className="text-center mb-6">
              <div className="flex items-center gap-2">
                <Heart className="w-8 h-8 text-[#00AEEF] fill-[#00AEEF]" />
                <span className="text-xl font-semibold text-gray-700">
                  Azina Health
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-800">
                Create Account!
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                Create your account to access your patient portal
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateAccount} className="space-y-4">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  autoComplete="username"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Password
                </label>

                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="new-password"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Confirm Password
                </label>

                <input
                  id="confirmPassword"
                  type="password"
                  name="confirmPassword"
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              {/* Error */}
              {error && <p className="text-sm text-red-500">{error}</p>}

              {/* Terms */}
              <label
                htmlFor="checkbox"
                className="flex items-start gap-2 text-sm text-gray-500"
              >
                <input
                  name="checkbox"
                  id="checkbox"
                  type="checkbox"
                  required
                  className="mt-1 accent-cyan-500"
                />

                <span>
                  I agree with{" "}
                  <span className="text-cyan-500">Terms of Services</span> &{" "}
                  <span className="text-cyan-500">Privacy Policy</span>
                </span>
              </label>

              {/* Create Account */}
              <button
                type="submit"
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 rounded-lg transition"
              >
                Create Account
              </button>
            </form>

            {/* Social Login */}
            <div className="mt-5">
              <div className="flex items-center gap-3">
                <div className="h-px bg-gray-200 flex-1" />
                <span className="text-xs text-gray-400">OR CONTINUE WITH</span>
                <div className="h-px bg-gray-200 flex-1" />
              </div>

              <div className="flex justify-center gap-5 mt-4">
                <button
                  type="button"
                  className="w-10 h-10 rounded-full border border-gray-200 hover:bg-gray-50"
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
            </div>

            {/* Login */}
            <p className="text-center text-sm text-gray-500 mt-5">
              Already have an account?{" "}
              <Link
                href="/Login"
                className="text-cyan-500 font-medium hover:text-cyan-600  "
              >
                Login to Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
