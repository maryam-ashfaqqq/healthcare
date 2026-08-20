"use client"

import type { Route } from "next"
import Link from "next/link"
import { usePathname } from "next/navigation"
export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  type SettingsMenu = {
    name: string
    href: Route
  }
  const settingsMenu: SettingsMenu[] = [
    {
      name: "Profile",
      href: "/patient-dashboard/Settings",
    },
    {
      name: "Notifications",
      href: "/patient-dashboard/Settings/Notifications",
    },
    {
      name: "Password",
      href: "/patient-dashboard/Settings/Password",
    },
    {
      name: "Payment Methods",
      href: "/patient-dashboard/Settings/Payment-Methods",
    },
  ]

  return (
    <div className=" bg-gray-50 p-4 md:p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-800">Settings</h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your account settings and preferences.
          </p>
        </div>

        {/* Settings Content */}
        <div className="flex flex-col md:flex-row gap-8 w-full items-start">
          {/* Settings Sidebar */}
          <aside className="w-full md:w-56 shrink-0">
            <nav className="space-y-2">
              {settingsMenu.map((item) => {
                const isActive =
                  item.href === "/patient-dashboard/Settings"
                    ? pathname === item.href
                    : pathname.startsWith(item.href)

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`block rounded-lg px-4 py-3 text-sm font-medium transition ${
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

          {/* Page Content */}
          <section className="min-w-0 bg-gray-50 flex-1">{children}</section>
        </div>
      </div>
    </div>
  )
}
