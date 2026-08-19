"use client"
import { Heart } from "lucide-react"
import type { Route } from "next"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type React from "react"
export default function PatientDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  type MenuItem = {
    name: string
    href: Route
  }

  const menuItems: MenuItem[] = [
    {
      name: "Dashboard",
      href: "/patient-dashboard",
    },
    {
      name: "Appointments",
      href: "/patient-dashboard/Appointments",
    },
    {
      name: "Prescriptions",
      href: "/patient-dashboard/Prescriptions",
    },
    {
      name: "Medical History",
      href: "/patient-dashboard/Medical-History",
    },
    {
      name: "Payments",
      href: "/patient-dashboard/Payments",
    },
    {
      name: "Reviews",
      href: "/patient-dashboard/Reviews",
    },
    {
      name: "Chats",
      href: "/patient-dashboard/Chats",
    },
    {
      name: "Settings",
      href: "/patient-dashboard/Settings",
    },
  ]
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6 border-b border-gray-100">
          <Heart className="w-8 h-8 text-[#00AEEF] fill-[#00AEEF]" />
          <h1 className="text-xl font-bold text-gray-800">Azina Health</h1>
        </div>
        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const isActive =
              item.href === "/patient-dashboard"
                ? pathname === item.href
                : pathname.startsWith(item.href)

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-cyan-500 text-white"
                    : "text-gray-600 hover:bg-cyan-50 hover:text-cyan-600"
                }`}
              >
                {item.name}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 min-h-screen flex-1">{children}</main>
    </div>
  )
}
