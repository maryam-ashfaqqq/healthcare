"use client"

import Link from "next/link"
import { useState } from "react"

const payments = [
  {
    id: "PAY-001",
    service: "STD/STI",
    condition: "Cough",
    clinic: "Dr Philip",
    payment: "$50.00",
    paidOn: "Nov 22, 2024",
  },
  {
    id: "PAY-002",
    service: "STD/STI",
    condition: "Cold",
    clinic: "Dr Philip",
    payment: "$75.00",
    paidOn: "Nov 22, 2024",
  },
  {
    id: "PAY-003",
    service: "STD/STI",
    condition: "Diabetes",
    clinic: "Dr Philip",
    payment: "$60.00",
    paidOn: "Nov 22, 2024",
  },
  {
    id: "PAY-004",
    service: "STD/STI",
    condition: "Cold",
    clinic: "Dr Philip",
    payment: "$50.00",
    paidOn: "Nov 22, 2024",
  },
  {
    id: "PAY-005",
    service: "STD/STI",
    condition: "Cough",
    clinic: "Dr Philip",
    payment: "$100.00",
    paidOn: "Nov 22, 2024",
  },
]

export default function PaymentsPage() {
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-800">Payments</h1>
        <p className="mt-1 text-sm text-gray-500">
          View your payment history and invoices.
        </p>
      </div>

      {/* Payments Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                  ID
                </th>

                <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                  Service
                </th>

                <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                  Condition
                </th>

                <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                  Clinic
                </th>

                <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                  Payment
                </th>

                <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                  Paid On
                </th>

                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {payments.map((payment) => (
                <tr
                  key={payment.id}
                  className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50"
                >
                  <td className="px-6 py-5 text-sm text-gray-700">
                    {payment.id}
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-700">
                    {payment.service}
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-600">
                    {payment.condition}
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-600">
                    {payment.clinic}
                  </td>

                  <td className="px-6 py-5 text-sm font-medium text-gray-800">
                    {payment.payment}
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-600">
                    {payment.paidOn}
                  </td>

                  {/* Three Dots */}
                  <td className="relative px-6 py-5 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenu(openMenu === payment.id ? null : payment.id)
                      }
                      className="rounded-full px-2 py-1 text-xl font-bold text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                    >
                      ⋮
                    </button>

                    {openMenu === payment.id && (
                      <div className="absolute right-6 top-14 z-20 w-40 rounded-lg border border-gray-200 bg-white py-2 text-left shadow-lg">
                        <Link
                          href={`/patient-dashboard/Invoice-Details?id=${payment.id}`}
                          onClick={() => setOpenMenu(null)}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-cyan-50 hover:text-cyan-600"
                        >
                          View Invoice
                        </Link>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4">
          <p className="text-sm text-gray-500">Showing 1–5 of 10 payments</p>

          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-md border border-gray-200 px-3 py-1 text-sm text-gray-400"
            >
              Previous
            </button>

            <button
              type="button"
              className="rounded-md bg-cyan-500 px-3 py-1 text-sm text-white"
            >
              1
            </button>

            <button
              type="button"
              className="rounded-md border border-gray-200 px-3 py-1 text-sm text-gray-600 hover:bg-gray-50"
            >
              2
            </button>

            <button
              type="button"
              className="rounded-md border border-gray-200 px-3 py-1 text-sm text-gray-600 hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
