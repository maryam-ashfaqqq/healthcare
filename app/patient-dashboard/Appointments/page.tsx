const appointments = [
  {
    patient: "Sarah Johnson",
    doctor: "Dr. Emily Carter",
    date: "Aug 12, 2026",
    time: "10:00 AM",
    type: "Virtual",
    status: "Confirmed",
  },
  {
    patient: "Michael Smith",
    doctor: "Dr. James Wilson",
    date: "Aug 13, 2026",
    time: "11:30 AM",
    type: "In-person",
    status: "Pending",
  },
  {
    patient: "Emma Davis",
    doctor: "Dr. Sarah Ahmed",
    date: "Aug 14, 2026",
    time: "02:00 PM",
    type: "Virtual",
    status: "Confirmed",
  },
  {
    patient: "John Brown",
    doctor: "Dr. Olivia Smith",
    date: "Aug 15, 2026",
    time: "09:30 AM",
    type: "In-person",
    status: "Cancelled",
  },
  {
    patient: "Olivia Wilson",
    doctor: "Dr. Emily Carter",
    date: "Aug 16, 2026",
    time: "03:00 PM",
    type: "Virtual",
    status: "Confirmed",
  },
]

export default function AppointmentsPage() {
  return (
    <main className="flex-1 p-5 md:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Appointments</h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage and view your appointments
          </p>
        </div>

        <button
          type="button"
          className="rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-cyan-600"
        >
          + New Appointment
        </button>
      </div>

      {/* Filters */}
      <section className="mb-5 rounded-xl border bg-white p-4">
        <div className="flex flex-col gap-3 md:flex-row">
          <input
            name="search"
            type="search"
            placeholder="Search appointments..."
            className="flex-1 rounded-lg border px-4 py-2.5 text-sm outline-none focus:border-cyan-500"
          />

          <select
            name="status"
            className="rounded-lg border px-4 py-2.5 text-sm outline-none"
          >
            <option>All Status</option>
            <option>Confirmed</option>
            <option>Pending</option>
            <option>Cancelled</option>
          </select>

          <select
            name="type"
            className="rounded-lg border px-4 py-2.5 text-sm outline-none"
          >
            <option>All Types</option>
            <option>Virtual</option>
            <option>In-person</option>
          </select>
        </div>
      </section>

      {/* Appointments Table */}
      <section className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[400px] text-left text-sm">
            <thead className="border-b bg-slate-50">
              <tr>
                <th className="px-5 py-4 font-medium text-slate-600">
                  Patient
                </th>

                <th className="px-5 py-4 font-medium text-slate-600">Doctor</th>

                <th className="px-5 py-4 font-medium text-slate-600">Date</th>

                <th className="px-5 py-4 font-medium text-slate-600">Time</th>

                <th className="px-5 py-4 font-medium text-slate-600">Type</th>

                <th className="px-5 py-4 font-medium text-slate-600">Status</th>

                <th className="px-5 py-4 font-medium text-slate-600">Action</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((appointment) => (
                <tr
                  key={`${appointment.patient}-${appointment.date}`}
                  className="border-b last:border-0 hover:bg-slate-50"
                >
                  <td className="px-5 py-4 font-medium">
                    {appointment.patient}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {appointment.doctor}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {appointment.date}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {appointment.time}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {appointment.type}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        appointment.status === "Confirmed"
                          ? "bg-green-100 text-green-700"
                          : appointment.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <a
                      href="/patient-dashboard/Appointments-details"
                      className="font-medium text-cyan-600 hover:text-cyan-700"
                    >
                      View Details
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t px-5 py-4">
          <p className="text-sm text-slate-500">
            Showing 1–5 of 20 appointments
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-lg border px-3 py-1.5 text-sm"
            >
              Previous
            </button>

            <button
              type="submit"
              className="rounded-lg bg-cyan-500 px-3 py-1.5 text-sm text-white"
            >
              1
            </button>

            <button
              type="submit"
              className="rounded-lg border px-3 py-1.5 text-sm"
            >
              2
            </button>

            <button
              type="submit"
              className="rounded-lg border px-3 py-1.5 text-sm"
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
