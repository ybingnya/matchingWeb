type StatusBadgeProps = {
  label: string;
};

const badgeStyles: Record<string, string> = {
  인기: "bg-[#ff7b54]/18 text-[#ffb49d] border-[#ff7b54]/30",
  급구: "bg-[#ffd56f]/16 text-[#ffe6a6] border-[#ffd56f]/30",
  추천: "bg-[#00b894]/16 text-[#80f0d1] border-[#00b894]/30",
  신규: "bg-[#56ccf2]/16 text-[#bdefff] border-[#56ccf2]/30",
  마감임박: "bg-[#7f5af0]/16 text-[#d6c8ff] border-[#7f5af0]/30",
};

export function StatusBadge({ label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
        badgeStyles[label] ?? "border-white/10 bg-white/10 text-white"
      }`}
    >
      {label}
    </span>
  );
}
