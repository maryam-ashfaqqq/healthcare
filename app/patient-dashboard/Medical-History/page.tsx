import Link from "next/link"

export default function MedicalHistoryPage() {
  return (
    <main className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Medical History</h1>

          <p className="mt-2 text-sm text-gray-500">
            View your medical history and health records.
          </p>
        </div>

        <Link
          href="/patient-dashboard/Add-Medical-History"
          className="rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600"
        >
          Medical-History
        </Link>
      </div>

      {/* Patient Information */}
      <section className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-semibold text-gray-900">
          Patient Information
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm text-gray-500">Patient Name</p>
            <p className="mt-1 font-medium text-gray-900">Olivia Wilson</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Blood Group</p>
            <p className="mt-1 font-medium text-gray-900">O+</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Age</p>
            <p className="mt-1 font-medium text-gray-900">28 Years</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Allergies</p>
            <p className="mt-1 font-medium text-red-600">Penicillin</p>
          </div>
        </div>
      </section>

      {/* Medical Conditions */}
      <section className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-gray-900">
          Medical Conditions
        </h2>

        <div className="rounded-lg bg-gray-50 p-4">
          <h3 className="font-medium text-gray-900">Asthma</h3>

          <p className="mt-1 text-sm text-gray-500">
            Diagnosed in 2021. Currently under regular monitoring.
          </p>
        </div>
      </section>
      <section className="mt-6 rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Demographic Info
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          View and manage patient demographic information.
        </p>

        <Link
          href="/patient-dashboard/Patient-Demographic"
          className="mt-4 inline-block rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600"
        >
          View Demographic Info
        </Link>
      </section>

      {/* Previous Surgeries */}
      <section className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-gray-900">
          Previous Surgeries
        </h2>

        <div className="rounded-lg bg-gray-50 p-4">
          <h3 className="font-medium text-gray-900">Appendectomy</h3>

          <p className="mt-1 text-sm text-gray-500">Performed in 2022</p>
        </div>
      </section>

      {/* Current Medications */}
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-gray-900">
          Current Medications
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border p-4">
            <h3 className="font-medium text-gray-900">Amoxicillin 500mg</h3>

            <p className="mt-1 text-sm text-gray-500">Twice daily</p>

            <p className="mt-1 text-sm text-gray-500">Prescribed for 7 days</p>
          </div>

          <div className="rounded-lg border p-4">
            <h3 className="font-medium text-gray-900">Paracetamol 500mg</h3>

            <p className="mt-1 text-sm text-gray-500">As needed</p>

            <p className="mt-1 text-sm text-gray-500">For pain and fever</p>
          </div>
        </div>
      </section>
    </main>
  )
}
