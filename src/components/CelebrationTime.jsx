export default function CelebrationTime({ celebration }) {
  const { time, outsideWinter } = celebration
  if (!outsideWinter) return <span className="whitespace-nowrap">{time}</span>

  return (
    <span className="inline-flex flex-col gap-1">
      <span>{time} <span className="font-sans text-sm font-medium">en hiver</span></span>
      <span>{outsideWinter} <span className="font-sans text-sm font-medium">hors hiver</span></span>
    </span>
  )
}
