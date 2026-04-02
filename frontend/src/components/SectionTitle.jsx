export default function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-2xl bg-[#0A1428] p-3 text-[#C89B3C] ring-1 ring-[#C89B3C]/30">
        <Icon className="h-5 w-5" />
      </div>

      <div>
        <h2 className="text-xl font-bold text-[#F0E6D2]">
          {title}
        </h2>

        <p className="text-sm text-[#C8AA6E]">
          {subtitle}
        </p>
      </div>
    </div>
  )
}