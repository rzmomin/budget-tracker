type Props = {
  label: string;
  value: string;
  color?: "green" | "red" | "blue" | "neutral";
  highlight?: boolean;
};

const colorMap = {
  green: "text-emerald-600",
  red: "text-rose-600",
  blue: "text-brand-600",
  neutral: "text-slate-900",
};

export default function MetricCard({
  label,
  value,
  color = "neutral",
  highlight = false,
}: Props) {
  return (
    <div
      className={`metric-card ${
        highlight ? "ring-2 ring-brand-500/20 bg-brand-50/40" : ""
      }`}
    >
      <p className="text-xs font-medium text-slate-500 mb-1">{label}</p>
      <p className={`text-xl font-display font-semibold ${colorMap[color]}`}>
        {value}
      </p>
    </div>
  );
}
