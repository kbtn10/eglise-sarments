import { Info } from "lucide-react"

export default function ChristmasSchedule({ schedule }) {
  return (
    <div className="space-y-6">
      {schedule.intro.map((paragraph, index) => (
        <p key={index} className="leading-relaxed text-slate-700">{paragraph}</p>
      ))}
      {schedule.days.map(({ date, feast, entries }, dayIndex) => (
        <section
          key={dayIndex}
          aria-labelledby={`christmas-day-${dayIndex}`}
          className="overflow-hidden rounded-2xl border border-church-100"
        >
          <div className="bg-church-50 px-4 py-4 sm:px-6">
            <h2 id={`christmas-day-${dayIndex}`} className="font-serif text-xl font-bold text-church-900 sm:text-2xl">{date}</h2>
            <p className="mt-1 text-sm font-medium leading-snug text-church-800">{feast}</p>
          </div>
          <ul className="divide-y divide-slate-100">
            {entries.map(({ time, timeNote, label, details, cancelled }, index) => (
              <li
                key={index}
                className={`grid grid-cols-[3.75rem_minmax(0,1fr)] items-baseline gap-3 px-4 py-4 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-4 sm:px-6 ${cancelled ? "bg-amber-50" : ""}`}
              >
                <span className={`whitespace-nowrap font-bold tabular-nums ${cancelled ? "text-amber-900" : "text-church-800"}`}>{time}</span>
                <div className="space-y-1">
                  <p className={`flex items-baseline gap-2 font-semibold leading-snug ${cancelled ? "text-amber-950" : "text-slate-900"}`}>
                    {cancelled && <Info aria-hidden="true" className="relative top-0.5 size-4 shrink-0" />}
                    <span>{label}</span>
                  </p>
                  {timeNote && <p className="text-sm leading-relaxed text-slate-700">{timeNote}</p>}
                  {details && <p className="text-sm leading-relaxed text-slate-700">{details}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
