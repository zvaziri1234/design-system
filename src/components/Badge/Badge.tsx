import "./badge.css";

export default function Badge({
  label = "",
  variant = "success",
}: {
  label?: string;
  variant?: "success" | "warning" | "error";
}) {
  return <span className={`badge badge-${variant}`}>{label}</span>;
}
