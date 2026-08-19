"use client"

import { useState } from "react"

export default function PaymentMethodsPage() {
  const [selectedCard, setSelectedCard] = useState("card1")
  const [showMessage, setShowMessage] = useState(false)

  const handleSave = () => {
    setShowMessage(true)

    setTimeout(() => {
      setShowMessage(false)
    }, 3000)
  }

  return (
    <div className="relative rounded-xl bg-white p-6 shadow-sm">
      {/* Success Popup */}
      {showMessage && (
        <div className="fixed right-6 top-6 z-50 rounded-lg bg-green-500 px-5 py-3 text-sm font-medium text-white shadow-lg">
          ✓ Changes saved successfully!
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800">Payment Methods</h2>

        <p className="mt-1 text-sm text-gray-500">
          Manage your saved payment methods and billing information.
        </p>
      </div>

      {/* Saved Cards */}
      <div className="space-y-4">
        {/* Card 1 */}
        <div className="flex items-center justify-between rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold text-gray-700">
              VISA
            </div>

            <div>
              <p className="font-medium text-gray-800">Visa ending in 4242</p>

              <p className="mt-1 text-sm text-gray-500">Expires 12/28</p>
            </div>
          </div>

          <input
            type="radio"
            name="payment"
            id="payment"
            checked={selectedCard === "card1"}
            onChange={() => setSelectedCard("card1")}
            className="h-4 w-4 accent-cyan-500"
          />
        </div>

        {/* Card 2 */}
        <div className="flex items-center justify-between rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold text-gray-700">
              CARD
            </div>

            <div>
              <p className="font-medium text-gray-800">
                Mastercard ending in 5555
              </p>

              <p className="mt-1 text-sm text-gray-500">Expires 08/27</p>
            </div>
          </div>

          <input
            type="radio"
            name="payments"
            id="payments"
            checked={selectedCard === "card2"}
            onChange={() => setSelectedCard("card2")}
            className="h-4 w-4 accent-cyan-500"
          />
        </div>
      </div>

      {/* Add Payment Method */}
      <button
        type="button"
        className="mt-6 rounded-lg border border-cyan-500 px-5 py-2.5 text-sm font-medium text-cyan-600 transition hover:bg-cyan-50"
      >
        + Add New Payment Method
      </button>

      {/* Save Changes */}
      <div className="mt-8 flex justify-end border-t border-gray-100 pt-6">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-lg bg-cyan-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-cyan-600"
        >
          Save Changes
        </button>
      </div>
    </div>
  )
}
