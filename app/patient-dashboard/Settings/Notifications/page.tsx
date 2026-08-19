"use client"

import { useState } from "react"

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    appointments: true,
    prescriptions: false,
    healthTips: false,
  })

  const [showMessage, setShowMessage] = useState(false)

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handleSave = () => {
    setShowMessage(true)

    setTimeout(() => {
      setShowMessage(false)
    }, 3000)
  }

  const notificationItems = [
    {
      key: "email" as const,
      title: "Email Notifications",
      description: "Receive important updates and notifications by email.",
    },
    {
      key: "sms" as const,
      title: "SMS Notifications",
      description: "Receive notifications and reminders through SMS.",
    },
    {
      key: "appointments" as const,
      title: "Appointment Reminders",
      description: "Get reminders about your upcoming appointments.",
    },
    {
      key: "prescriptions" as const,
      title: "Prescription Updates",
      description: "Receive updates about your prescriptions and medicines.",
    },
    {
      key: "healthTips" as const,
      title: "Health Tips",
      description: "Receive useful health tips and wellness information.",
    },
  ]

  return (
    <div className="relative rounded-xl bg-white p-6 shadow-sm">
      {/* Success Notification */}
      {showMessage && (
        <div className="fixed right-6 top-6 z-50 rounded-lg bg-green-500 px-5 py-3 text-sm font-medium text-white shadow-lg">
          ✓ Changes saved successfully!
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800">Notifications</h2>

        <p className="mt-1 text-sm text-gray-500">
          Manage your notification preferences and alerts.
        </p>
      </div>

      {/* Notification Settings */}
      <div className="divide-y divide-gray-100">
        {notificationItems.map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between gap-6 py-5"
          >
            <div>
              <h3 className="text-sm font-medium text-gray-800">
                {item.title}
              </h3>

              <p className="mt-1 text-sm text-gray-500">{item.description}</p>
            </div>

            {/* Toggle */}
            <button
              type="button"
              onClick={() => toggleNotification(item.key)}
              className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                notifications[item.key] ? "bg-cyan-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                  notifications[item.key] ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <div className="mt-6 flex justify-end border-t border-gray-100 pt-6">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-lg bg-cyan-500 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600"
        >
          Save Changes
        </button>
      </div>
    </div>
  )
}
