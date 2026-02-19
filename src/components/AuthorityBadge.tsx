const STYLES: Record<string, string> = {
  admin: "bg-red-100 text-red-800",
  consultant: "bg-blue-100 text-blue-800",
  staff: "bg-gray-100 text-gray-700",
};

export default function AuthorityBadge({ level }: { level: string }) {
  const style = STYLES[level] || STYLES.staff;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${style}`}>
      {level.charAt(0).toUpperCase() + level.slice(1)}
    </span>
  );
}
