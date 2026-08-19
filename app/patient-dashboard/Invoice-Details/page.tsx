"use client"

import Link from "next/link"

export default function InvoicePage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mt-4 text-3xl font-semibold text-gray-800">Invoice</h1>
        <p className="mt-1 text-sm text-gray-500">
          View your invoice and payment details.
        </p>
        <Link
          href="/patient-dashboard/Payments"
          className="mt-4 inline-block rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600"
        >
          Back to Payments
        </Link>{" "}
      </div>
      {/* Invoice Card */}
      <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Invoice Header */}
        <div className="flex items-center justify-between border-b border-gray-200 p-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Azina Health
            </h2>
            <p className="mt-1 text-sm text-gray-500">Patient Invoice</p>
          </div>

          <div className="text-right">
            <p className="text-sm text-gray-500">Invoice ID</p>
            <p className="font-semibold text-gray-800">INV-2026-001</p>
          </div>
        </div>

        {/* Patient Information */}
        <div className="grid gap-6 border-b border-gray-200 p-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Patient</p>
            <p className="mt-1 font-medium text-gray-800">John Carter</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Invoice Date</p>
            <p className="mt-1 font-medium text-gray-800">Aug 15, 2026</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Doctor</p>
            <p className="mt-1 font-medium text-gray-800">Dr. Emily Carter</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Payment Status</p>
            <span className="mt-1 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
              Paid
            </span>
          </div>
        </div>

        {/* Invoice Items */}
        <div className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-gray-800">
            Invoice Details
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gray-200 text-gray-500">
                <tr>
                  <th className="py-3">Description</th>
                  <th className="py-3">Date</th>
                  <th className="py-3 text-right">Amount</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-4">Doctor Consultation</td>
                  <td className="py-4 text-gray-500">Aug 15, 2026</td>
                  <td className="py-4 text-right">$120.00</td>
                </tr>

                <tr className="border-b border-gray-100">
                  <td className="py-4">Medical Service Fee</td>
                  <td className="py-4 text-gray-500">Aug 15, 2026</td>
                  <td className="py-4 text-right">$30.00</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Total */}
          <div className="mt-6 flex justify-end">
            <div className="w-full max-w-xs space-y-3">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span>
                <span>$150.00</span>
              </div>

              <div className="flex justify-between text-sm text-gray-500">
                <span>Tax</span>
                <span>$0.00</span>
              </div>

              <div className="flex justify-between border-t border-gray-200 pt-3 text-lg font-semibold text-gray-800">
                <span>Total</span>
                <span>$150.00</span>
              </div>
            </div>
          </div>

          {/* Action */}
          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-lg bg-cyan-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-cyan-600"
            >
              Print Invoice
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
