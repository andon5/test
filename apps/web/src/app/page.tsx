const detailers = [
  { name: "Kyiv Auto Spa", rating: "4.9", jobs: 128, nextSlot: "Сьогодні 16:30" },
  { name: "Gloss Garage", rating: "4.8", jobs: 92, nextSlot: "Завтра 10:00" },
  { name: "Detail Lab UA", rating: "4.7", jobs: 74, nextSlot: "Завтра 13:30" }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-8">
        <header className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-emerald-700">Airwash MVP</p>
            <h1 className="text-3xl font-semibold tracking-normal">Бронювання детейлінгу</h1>
          </div>
          <button className="h-10 rounded-md bg-slate-950 px-4 text-sm font-medium text-white">
            Стати детейлером
          </button>
        </header>

        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <form className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <label className="flex flex-col gap-2 text-sm font-medium">
              Локація
              <input
                className="h-11 rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-emerald-600"
                placeholder="Київ, Оболонь"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Послуга
              <select className="h-11 rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-emerald-600">
                <option>Глибока чистка салону</option>
                <option>Мийка та полірування кузова</option>
                <option>Повний детейлінг пакет</option>
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Дата і час
              <input
                className="h-11 rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-emerald-600"
                type="datetime-local"
              />
            </label>
            <button className="mt-2 h-11 rounded-md bg-emerald-700 text-sm font-semibold text-white">
              Знайти детейлерів
            </button>
          </form>

          <div className="grid gap-4">
            {detailers.map((detailer) => (
              <article
                className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-[1fr_auto]"
                key={detailer.name}
              >
                <div>
                  <h2 className="text-xl font-semibold">{detailer.name}</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Рейтинг {detailer.rating}, виконано {detailer.jobs} замовлень
                  </p>
                  <p className="mt-3 text-sm font-medium text-emerald-700">Найближчий слот: {detailer.nextSlot}</p>
                </div>
                <button className="h-10 self-center rounded-md border border-slate-300 px-4 text-sm font-medium">
                  Профіль
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

