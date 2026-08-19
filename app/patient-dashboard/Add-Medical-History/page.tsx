import Link from "next/link"

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">
              Add Medical History
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Add patient's medical history and health information.
            </p>
          </div>

          <Link
            href="/patient-dashboard/Medical-History"
            className="rounded-lg border bg-cyan-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600"
          >
            Back to Medical History
          </Link>
        </div>

        {/* Form */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Medical Condition */}
            <div>
              <label
                htmlFor="condition"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Medical Condition
              </label>
              <input
                id="condition"
                type="text"
                placeholder="e.g. Diabetes"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-cyan-500"
              />
            </div>

            {/* Diagnosis Date */}
            <div>
              <label
                htmlFor="diagnosisDate"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Diagnosis Date
              </label>
              <input
                id="diagnosisDate"
                type="date"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-cyan-500"
              />
            </div>

            {/* Doctor */}
            <div>
              <label
                htmlFor="doctor"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Doctor
              </label>
              <input
                id="doctor"
                type="text"
                placeholder="Enter doctor's name"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-cyan-500"
              />
            </div>

            {/* Status */}
            <div>
              <label
                htmlFor="status"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Status
              </label>
              <select
                id="status"
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-cyan-500"
                defaultValue=""
              >
                <option value="" disabled>
                  Select status
                </option>
                <option value="active">Active</option>
                <option value="resolved">Resolved</option>
                <option value="ongoing">Ongoing</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="mt-5">
            <label
              htmlFor=" description"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Medical History / Description
            </label>

            <textarea
              id="description"
              rows={5}
              placeholder="Enter patient's medical history, symptoms, previous treatments, etc."
              className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-cyan-500"
            />
          </div>

          {/* Allergies */}
          <div className="mt-5">
            <label
              htmlFor=" allergies"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Allergies
            </label>

            <input
              id=" allergies"
              type="text"
              placeholder="e.g. Penicillin, dust, peanuts"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-cyan-500"
            />
          </div>

          {/* Buttons */}
          <div className="mt-6 flex justify-end gap-3">
            <Link
              href="/patient-dashboard/Medical-History"
              className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              Cancel
            </Link>

            <button
              type="button"
              className="rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600"
            >
              Add Medical History
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
