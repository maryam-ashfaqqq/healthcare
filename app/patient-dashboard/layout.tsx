"use client"
import { Heart, Menu, X } from "lucide-react"
import type { Route } from "next"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type React from "react"
import { useState } from "react"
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

  const [sidebarOpen, setSidebarOpen] = useState(false)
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
    <div className=" bg-gray-50 flex min-h-screen">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-full  max-w-73 bg-white border-r border-gray-200 z-50 transform transition-transform duration-200 ease-in-out 
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      md:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between gap-3 px-6 py-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 text-[#00AEEF] fill-[#00AEEF]" />
            <h1 className=" text-xl font-bold text-gray-800">Azina Health</h1>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1 text-gray-500 hover:text-cyan-600"
          >
            <X className="w-5 h-5" />
          </button>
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
                onClick={() => setSidebarOpen(false)}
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

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}

      <main className=" w-full md:ml-64 pt-16 md:pt-0 px-4 md:px-6  pb-6 overflow-x-hidden">
        <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b z-40 flex items-center px-4">
          <button type="button" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="ml-4 font-bold">Dashboard</h1>
        </div>

        <div className="pt-4">{children}</div>
      </main>
    </div>
  )
}
