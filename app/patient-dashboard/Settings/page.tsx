"use client"
import Image from "next/image"
import { useState } from "react"
export default function ProfilePage() {
  const [showMessage, setShowMessage] = useState(false)

  const handleUpdate = () => {
    setShowMessage(true)

    setTimeout(() => {
      setShowMessage(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-800">Profile</h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your personal information and profile details.
        </p>
      </div>

      {/* Profile Section */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        {/* Profile Image */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
                alt="Profile"
                fill
                sizes="50vw"
                priority
                loading="eager"
                className="h-24 w-24 rounded-full object-cover"
              />

              <div className="absolute bottom-1 right-1 flex h-7 w-7 items-center justify-center rounded-full bg-cyan-500 text-sm text-white">
                +
              </div>
            </div>
            {/* Online/Edit icon */}
            <div className="absolute bottom-1 right-1 flex h-7 w-7 items-center justify-center rounded-full bg-cyan-500 text-white">
              +
            </div>
          </div>

          {/* Name */}
          <h2 className="mt-3 text-lg font-semibold text-gray-800">
            Olivia Wilson
          </h2>

          {/* Small profile details */}
          <div className="mt-2 flex items-center gap-6 text-xs text-gray-400">
            <span>📅 Joined March 2024</span>
            <span>▣ ID: 39495</span>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-100" />

        {/* Personal Information */}
        <div>
          <h2 className="mb-6 text-lg font-semibold text-gray-800">
            Personal Information
          </h2>

          <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
            {/* First Name */}
            <div>
              <p className="mb-1 text-xs text-gray-400">First Name</p>

              <p className="text-sm font-medium text-gray-700">Olivia</p>
            </div>

            {/* Last Name */}
            <div>
              <p className="mb-1 text-xs text-gray-400">Last Name</p>

              <p className="text-sm font-medium text-gray-700">Wilson</p>
            </div>

            {/* Phone */}
            <div>
              <p className="mb-1 text-xs text-gray-400">Phone</p>

              <p className="text-sm font-medium text-gray-700">
                +1 (234) 567-8900
              </p>
            </div>

            {/* Address */}
            <div>
              <p className="mb-1 text-xs text-gray-400">Address</p>

              <p className="text-sm font-medium text-gray-700">
                4517 Washington Ave
              </p>
            </div>

            {/* City */}
            <div>
              <p className="mb-1 text-xs text-gray-400">City</p>

              <p className="text-sm font-medium text-gray-700">Manchester</p>
            </div>

            {/* State */}
            <div>
              <p className="mb-1 text-xs text-gray-400">State</p>

              <p className="text-sm font-medium text-gray-700">Kentucky</p>
            </div>

            {/* ZIP */}
            <div>
              <p className="mb-1 text-xs text-gray-400">ZIP Code</p>

              <p className="text-sm font-medium text-gray-700">39495</p>
            </div>
          </div>

          {/* Update Button */}
          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={handleUpdate}
              className="rounded-lg bg-cyan-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-cyan-600"
            >
              Update Info
            </button>
          </div>
        </div>
      </div>

      {/* Success Notification */}
      {showMessage && (
        <div className="fixed right-6 top-6 z-50 rounded-lg bg-green-500 px-5 py-3 text-sm font-medium text-white shadow-lg">
          Your profile information has been updated successfully.
        </div>
      )}
    </div>
  )
}
