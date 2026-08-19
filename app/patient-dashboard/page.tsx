"use client"

const stats = [
  {
    title: "Total Appointments",
    value: "+50",
    change: "+25% from last month",
  },
  {
    title: "Total Prescriptions",
    value: "+50",
    change: "+12% from last month",
  },
  {
    title: "Payments",
    value: "+50",
    change: "+18% from last month",
  },
  {
    title: "Refunds",
    value: "+50",
    change: "+8% from last month",
  },
]

const appointments = [
  ["Sep 24, 2024", "John Doe", "Urgent Care"],
  ["Sep 25, 2024", "Jane Martin", "Therapy"],
  ["Sep 26, 2024", "Jack Moore", "Women's Health"],
  ["Sep 27, 2024", "Katherine M.", "Men's Health"],
]

const prescriptions = [
  [
    "#5485",
    "Mental Stress",
    "Urgent Care",
    "Mental Stress",
    "Dr. Emily Carter",
  ],
  [
    "#5486",
    "Mental Stress",
    "Urgent Care",
    "Mental Stress",
    "Dr. James Wilson",
  ],
  ["#5487", "Mental Stress", "Urgent Care", "Mental Stress", "Dr. Sara Ahmed"],
  [
    "#5488",
    "Mental Stress",
    "Urgent Care",
    "Mental Stress",
    "Dr. Olivia Smith",
  ],
]

export default function DashboardPage() {
  return (
    <main className="h-screen overflow-hidden bg-gray-50">
      <div className="h-full p-4">
        {/* Header */}
        <div className="mb-3">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>

          <p className="text-xs text-gray-500">
            Manage your profile settings and information
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-4 md:grid-cols-4 gap-3 mb-3">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="rounded-lg border border-gray-200 bg-white px-4 py-3"
            >
              <p className="text-xs text-gray-500">{stat.title}</p>

              <h2 className="mt-1 text-xl font-bold text-gray-800">
                {stat.value}
              </h2>

              <p className="text-[10px] text-gray-400">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-3">
          {/* Payments Chart */}
          <div className="rounded-lg border border-gray-200 bg-white p-3">
            <h2 className="mb-2 text-sm font-semibold text-gray-800">
              Payments
            </h2>

            <div className="flex h-32 items-end justify-between gap-2 px-2">
              {[55, 72, 88, 48, 42, 70].map((height) => (
                <div
                  key={`bar-${height}`}
                  className="w-full rounded-t-md bg-cyan-500"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>

            <div className="mt-2 flex justify-between text-[9px] text-gray-400">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
            </div>
          </div>

          {/* Appointments Chart */}
          <div className="rounded-lg border border-gray-200 bg-white p-3">
            <h2 className="mb-2 text-sm font-semibold text-gray-800">
              Appointments
            </h2>

            <div className="relative h-32">
              <div className="absolute left-0 right-0 top-1/2 border-t border-gray-200" />

              <svg
                aria-label="health chart"
                viewBox="0 0 400 120"
                className="h-full w-full"
                role="img"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 90 C50 20, 70 80, 110 55 S170 90, 210 45 S270 80, 320 25 S370 70, 400 50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-cyan-500"
                />

                <path
                  d="M0 105 C50 70, 80 100, 120 75 S180 105, 220 65 S280 95, 320 60 S370 100, 400 75"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-gray-300"
                />
              </svg>
            </div>

            <div className="flex justify-center gap-4 text-[9px] text-gray-400">
              <span>● Completed</span>
              <span>● Upcoming</span>
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="rounded-lg border border-gray-200 bg-white p-3">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-800">
                Upcoming Appointments
              </h2>

              <button type="button" className="text-[10px] text-cyan-600">
                View All
              </button>
            </div>

            <div className="space-y-2">
              {appointments.map((appointment) => (
                <div
                  key={appointment[0] + appointment[1]}
                  className="flex items-center justify-between text-[9px] text-gray-500"
                >
                  <span>{appointment[0]}</span>

                  <span className="font-medium text-gray-700">
                    {appointment[1]}
                  </span>

                  <span>{appointment[2]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Prescriptions */}
        <div className="rounded-lg border border-gray-200 bg-white p-3">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-gray-800">
                Prescriptions
              </h2>

              <p className="text-[9px] text-gray-400">Recent prescriptions</p>
            </div>

            <button type="button" className="text-[10px] text-cyan-600">
              View All
            </button>
          </div>

          <div className="grid grid-cols-5 gap-2 border-b border-gray-100 pb-2 text-[9px] font-semibold text-gray-500">
            <span>ID</span>
            <span>Prescription</span>
            <span>Service</span>
            <span>Condition</span>
            <span>Doctor</span>
          </div>

          <div className="divide-y divide-gray-100">
            {prescriptions.map((prescription) => (
              <div
                key={prescription[0] + prescription[1]}
                className="grid grid-cols-5 gap-2 py-2 text-[9px] text-gray-600"
              >
                <span>{prescription[0]}</span>
                <span>{prescription[1]}</span>
                <span>{prescription[2]}</span>
                <span>{prescription[3]}</span>
                <span>{prescription[4]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
