import Link from "next/link"

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">
              Demographic Information
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              View and manage patient demographic information.
            </p>
          </div>

          <Link
            href="/patient-dashboard/Medical-History"
            className="rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600"
          >
            Back to Medical History
          </Link>
        </div>

        {/* Patient Information */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-gray-800">
            Patient Information
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-sm text-gray-500">Full Name</p>
              <p className="mt-1 font-medium text-gray-800">Olivia Wilson</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Date of Birth</p>
              <p className="mt-1 font-medium text-gray-800">15 March 1998</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Gender</p>
              <p className="mt-1 font-medium text-gray-800">Female</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="mt-1 font-medium text-gray-800">+92 300 1234567</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="mt-1 font-medium text-gray-800">
                olivia@example.com
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Blood Group</p>
              <p className="mt-1 font-medium text-gray-800">O+</p>
            </div>
          </div>

          {/* Address */}
          <div className="mt-6 border-t border-gray-100 pt-6">
            <p className="text-sm text-gray-500">Address</p>
            <p className="mt-1 font-medium text-gray-800">
              Lahore, Punjab, Pakistan
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
