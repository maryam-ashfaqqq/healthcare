"use client"

import Link from "next/link"

const prescriptions = [
  {
    id: 1,
    medicine: "Amoxicillin",
    dosage: "500 mg",
    frequency: "Twice a day",
    duration: "7 days",
    doctor: "Dr. Emily Carter",
    date: "Aug 10, 2026",
    status: "Active",
  },
  {
    id: 2,
    medicine: "Paracetamol",
    dosage: "500 mg",
    frequency: "As needed",
    duration: "5 days",
    doctor: "Dr. James Wilson",
    date: "Aug 08, 2026",
    status: "Active",
  },
  {
    id: 3,
    medicine: "Rapicort",
    dosage: "20 mg",
    frequency: "Once a day",
    duration: "14 days",
    doctor: "Dr. Sara Ahmed",
    date: "Jul 28, 2026",
    status: "Completed",
  },
  {
    id: "4",
    doctor: "Dr. Olivia Smith",
    date: "Aug 11, 2026",
    medicine: "Amoxicillin",
    dosage: "20mg",
    duration: "7 days",
    frequency: "Twice a day",
    status: "Active",
  },
]

export default function PrescriptionsPage() {
  return (
    <div className="space-y-6 ">
      <h1 className="text-2xl font-bold text-gray-900">Prescriptions</h1>

      <p className="mt-2 text-gray-500">View and manage your prescriptions.</p>

      <div className="mt-6 overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-5 py-4">Medicine</th>
              <th className="px-5 py-4">Dosage</th>
              <th className="px-5 py-4">Frequency</th>
              <th className="px-5 py-4">Doctor</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {prescriptions.map((prescription) => (
              <tr key={prescription.id} className="border-b last:border-0">
                <td className="px-5 py-4 font-medium">
                  {prescription.medicine}
                </td>

                <td className="px-5 py-4">{prescription.dosage}</td>

                <td className="px-5 py-4">{prescription.frequency}</td>

                <td className="px-5 py-4">{prescription.doctor}</td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-sm ${
                      prescription.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {prescription.status}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <Link
                    href={`/patient-dashboard/Prescriptions/${prescription.id}`}
                    className="font-medium text-cyan-600 hover:text-cyan-700"
                  >
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
