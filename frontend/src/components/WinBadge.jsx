export default function WinBadge({ win }) {
  return (
    <span
      className={
        win
          ? "inline-flex h-6 w-6 items-center justify-center rounded-md border border-emerald-600 bg-emerald-50 text-xs font-extrabold text-emerald-700"
          : "inline-flex h-6 w-6 items-center justify-center rounded-md border border-rose-600 bg-rose-50 text-xs font-extrabold text-rose-700"
      }
    >
      {win ? "V" : "D"}
    </span>
  )
}