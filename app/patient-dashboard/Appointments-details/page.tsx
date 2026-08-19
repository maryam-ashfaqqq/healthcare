import Image from "next/image"
import Link from "next/link"

const doctors = [
  {
    name: "Dr. Sara Ahmed",
    specialty: "General Physician",
    experience: "7+ Years",
    type: "In-Person & Virtual",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Dr. Emily Carter",
    specialty: "Internal Medicine",
    experience: "8+ Years",
    type: "In-Person & Virtual",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Dr. James Wilson",
    specialty: "Cardiologist",
    experience: "10+ Years",
    type: "In-Person & Virtual",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Dr. Olivia Smith",
    specialty: "Dermatologist",
    experience: "6+ Years",
    type: "In-Person & Virtual",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=500&q=80",
  },
]
export default function AppointmentDetails() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Doctor Details</h1>

          <p className="mt-2 text-gray-500">
            View information about your doctors and their available services.
          </p>
          <Link
            href="/patient-dashboard/Appointments"
            className="mt-4 inline-block rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-600"
          >
            Back to Appointments
          </Link>

          {/* </button> */}
        </div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <div
              key={doctor.name}
              className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100"
            >
              {/* Doctor Image */}
              <Image
                src={doctor.image}
                alt={doctor.name}
                width={500}
                height={500}
                className="h-64 w-full object-cover"
              />

              {/* Doctor Information */}
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900">
                  {doctor.name}
                </h2>

                <p className="mt-1 text-cyan-600 font-medium">
                  {doctor.specialty}
                </p>

                <div className="mt-5 space-y-3 text-sm text-gray-600">
                  <p>
                    <span className="font-semibold text-gray-800">
                      Experience:
                    </span>{" "}
                    {doctor.experience}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-800">
                      Consultation:
                    </span>{" "}
                    {doctor.type}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-800">
                      Availability:
                    </span>{" "}
                    Available
                  </p>
                </div>

                <button
                  type="button"
                  className="mt-6 w-full rounded-lg bg-cyan-600 px-4 py-3 font-medium text-white transition hover:bg-cyan-700"
                >
                  View Doctor
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
