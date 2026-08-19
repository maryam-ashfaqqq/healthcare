import Link from "next/link"

const reviews = [
  {
    id: "REV-001",
    service: "STD / STI",
    condition: "Skin Irritation",
    clinic: "Azina Health Clinic",
    rating: "5.0",
    review: "Excellent service and very professional.",
    cancelled: "Cancelled",
    date: "Aug 10, 2026",
  },
  {
    id: "REV-002",
    service: "STD / STI",
    condition: "Infection",
    clinic: "City Health Clinic",
    rating: "4.0",
    review: "Good consultation and helpful doctor.",
    cancelled: "Cancelled",
    date: "Aug 07, 2026",
  },
  {
    id: "REV-003",
    service: "STD / STI",
    condition: "Skin Rash",
    clinic: "Care Medical Clinic",
    rating: "5.0",
    review: "Very satisfied with the consultation.",
    cancelled: "Cancelled",
    date: "Aug 04, 2026",
  },
  {
    id: "REV-004",
    service: "STD / STI",
    condition: "Bacterial Infection",
    clinic: "Wellness Clinic",
    rating: "4.5",
    review: "The doctor explained everything clearly.",
    cancelled: "Cancelled",
    date: "Aug 01, 2026",
  },
]

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-5 sm:px-4 lg:px-5">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Reviews</h1>

            <p className="mt-1 text-sm text-gray-500">
              View your services and reviews.
            </p>
          </div>
          <Link
            href="/patient-dashboard"
            className="rounded-lg border bg-cyan-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600"
          >
            Back to Dashboard
          </Link>
        </div>
        {/* Reviews Table */}
        <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left">
              {/* Table Header */}
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                    ID
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                    Services
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                    Condition
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                    Clinic
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                    Rating
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                    Review
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                    Cancelled
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-gray-100">
                {reviews.map((item) => (
                  <tr key={item.id} className="transition hover:bg-gray-50">
                    {/* ID */}
                    <td className="px-5 py-5 text-sm font-medium text-gray-800">
                      {item.id}
                    </td>

                    {/* Services */}
                    <td className="px-5 py-5 text-sm text-gray-700">
                      {item.service}
                    </td>

                    {/* Condition */}
                    <td className="px-5 py-5 text-sm text-gray-700">
                      {item.condition}
                    </td>

                    {/* Clinic */}
                    <td className="px-5 py-5 text-sm text-gray-700">
                      {item.clinic}
                    </td>

                    {/* Rating */}
                    <td className="px-5 py-5">
                      <div className="flex items-center">
                        <span className="text-lg text-gray-700">☆</span>

                        <span className="ml-1 text-sm font-medium text-gray-700">
                          {item.rating}
                        </span>
                      </div>
                    </td>

                    {/* Review */}
                    <td className="max-w-xs px-5 py-5 text-sm text-gray-600">
                      {item.review}
                    </td>

                    {/* Cancelled */}
                    <td className="px-5 py-5">
                      <div>
                        <p className="text-sm font-medium text-gray-700">
                          {item.cancelled}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {item.date}
                        </p>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  )
}
