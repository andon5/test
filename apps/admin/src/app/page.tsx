const bookings = [
  { id: "BK-1001", client: "Очікує дані", detailer: "Kyiv Auto Spa", status: "CREATED" },
  { id: "BK-1002", client: "Очікує дані", detailer: "Gloss Garage", status: "ACCEPTED" },
  { id: "BK-1003", client: "Очікує дані", detailer: "Detail Lab UA", status: "DISPUTED" }
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8 text-slate-950">
      <section className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="flex flex-col gap-2 border-b border-slate-200 pb-5">
          <p className="text-sm font-medium uppercase tracking-wide text-emerald-700">Операції</p>
          <h1 className="text-3xl font-semibold tracking-normal">Airwash admin</h1>
        </header>

        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 font-semibold">Замовлення</th>
                <th className="px-4 py-3 font-semibold">Клієнт</th>
                <th className="px-4 py-3 font-semibold">Детейлер</th>
                <th className="px-4 py-3 font-semibold">Статус</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr className="border-t border-slate-200" key={booking.id}>
                  <td className="px-4 py-3 font-medium">{booking.id}</td>
                  <td className="px-4 py-3">{booking.client}</td>
                  <td className="px-4 py-3">{booking.detailer}</td>
                  <td className="px-4 py-3">{booking.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

