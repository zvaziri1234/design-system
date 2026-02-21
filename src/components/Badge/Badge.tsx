import "./badge.css";

export default function Badge({
  label = "",
  variant = "success",
}: {
  label?: string;
  variant?: "success" | "danger";
}) {
  return <span className={`badge badge-${variant}`}>{label}</span>;
}
