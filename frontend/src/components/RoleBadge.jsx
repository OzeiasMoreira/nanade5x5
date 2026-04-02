function getRoleConfig(role) {
  const base = "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold tracking-wide"

  const roles = {
    TOP: {
      label: "TOP",
      className: `${base} border-[#C89B3C]/30 bg-[#0A1428] text-[#F0E6D2]`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#C89B3C]">
          <path d="M4 18 12 4l8 14h-3.2L12 9.7 7.2 18Z" />
        </svg>
      )
    },
    JG: {
      label: "JG",
      className: `${base} border-[#C89B3C]/30 bg-[#0A1428] text-[#F0E6D2]`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#C89B3C]">
          <path d="M12 3c1.8 2.1 4.8 5.8 4.8 9.1A4.8 4.8 0 1 1 7.2 12.1C7.2 8.8 10.2 5.1 12 3Zm0 5.2c-1.3 1.7-2.4 3.2-2.4 4.5a2.4 2.4 0 1 0 4.8 0c0-1.3-1.1-2.8-2.4-4.5Z" />
        </svg>
      )
    },
    MID: {
      label: "MID",
      className: `${base} border-[#C89B3C]/30 bg-[#0A1428] text-[#F0E6D2]`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#C89B3C]">
          <path d="M6 19 17.5 5.5 19 7 7.5 20.5Z" />
          <path d="M5 7V5h4L7 7Zm10 12 2-2h2v2Z" />
        </svg>
      )
    },
    ADC: {
      label: "ADC",
      className: `${base} border-[#C89B3C]/30 bg-[#0A1428] text-[#F0E6D2]`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#C89B3C]">
          <path d="M4 12 12 4l8 8-8 8-1.4-1.4L16.2 13H5.5V11h10.7l-5.6-5.6Z" />
        </svg>
      )
    },
    SUP: {
      label: "SUP",
      className: `${base} border-[#C89B3C]/30 bg-[#0A1428] text-[#F0E6D2]`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#C89B3C]">
          <path d="M12 3 14.2 7.5 19 8.2l-3.5 3.4.8 4.8L12 14.1 7.7 16.4l.8-4.8L5 8.2l4.8-.7Z" />
        </svg>
      )
    }
  }

  return roles[role] || {
    label: role || "-",
    className: `${base} border-[#C89B3C]/20 bg-[#091428] text-[#C8AA6E]`,
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#C89B3C]">
        <circle cx="12" cy="12" r="5" />
      </svg>
    )
  }
}

export default function RoleBadge({ role }) {
  const config = getRoleConfig(role)

  return (
    <span className={config.className}>
      {config.icon}
      {config.label}
    </span>
  )
}