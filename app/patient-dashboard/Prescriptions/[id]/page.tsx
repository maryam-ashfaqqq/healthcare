import Link from "next/link"

const prescriptionDetails = {
  medicine: "Amoxicillin",
  dosage: "500 mg",
  frequency: "Twice a day",
  duration: "7 days",
  doctor: "Dr. Emily Carter",
  date: "August 10, 2026",
  status: "Active",
  instructions:
    "Take one capsule after breakfast and one capsule after dinner.",
  refills: "2 refills remaining",
}
type Props = {
  params: Promise<{ id: string }>
}

export default async function PrescriptionDetails({ params }: Props) {
  // params: Promise<{ id: string }>;
  // }) {
  const { id } = await params

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-cyan-600">Prescription #{id}</p>

            <h1 className="mt-1 text-3xl font-bold text-gray-900">
              Prescription Details
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              View complete information about your prescription.
            </p>
          </div>

          <Link
            href="/patient-dashboard/Prescriptions"
            className="mt-4 inline-block rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600"
          >
            Back to Prescriptions
          </Link>
        </div>

        {/* Prescription Card */}
        <div className="rounded-xl border bg-white shadow-sm">
          {/* Card Header */}
          <div className="flex flex-col gap-3 border-b p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {prescriptionDetails.medicine}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Prescribed by {prescriptionDetails.doctor}
              </p>
            </div>

            <span className="w-fit rounded-full bg-green-100 px-4 py-1.5 text-sm font-medium text-green-700">
              {prescriptionDetails.status}
            </span>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-sm text-gray-500">Medicine</p>
              <p className="mt-1 font-medium text-gray-900">
                {prescriptionDetails.medicine}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Dosage</p>
              <p className="mt-1 font-medium text-gray-900">
                {prescriptionDetails.dosage}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Frequency</p>
              <p className="mt-1 font-medium text-gray-900">
                {prescriptionDetails.frequency}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Duration</p>
              <p className="mt-1 font-medium text-gray-900">
                {prescriptionDetails.duration}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Doctor</p>
              <p className="mt-1 font-medium text-gray-900">
                {prescriptionDetails.doctor}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Prescription Date</p>
              <p className="mt-1 font-medium text-gray-900">
                {prescriptionDetails.date}
              </p>
            </div>
          </div>

          {/* Instructions */}
          <div className="border-t p-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Instructions
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              {prescriptionDetails.instructions}
            </p>
          </div>

          {/* Refills */}
          <div className="border-t p-6">
            <h3 className="text-lg font-semibold text-gray-900">Refills</h3>

            <p className="mt-2 text-sm text-gray-600">
              {prescriptionDetails.refills}
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
