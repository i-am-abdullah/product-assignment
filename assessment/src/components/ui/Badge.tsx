interface BadgeProps {
  label: string;
  status: "available" | "out";
}

export default function Badge({ label, status }: BadgeProps) {
  const styles =
    status === "available"
      ? "bg-green-100 text-primary"
      : "bg-gray-200 text-gray-600";

  return (
    <span
      className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${styles}`}
    >
      {label}
    </span>
  );
}
