interface TechBadgeProps {
  label: string;
  className?: string;
}

export default function TechBadge({ label, className = '' }: TechBadgeProps) {
  return (
    <span className={`inline-block px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded font-medium transition-all duration-150 hover:bg-gray-700 hover:scale-[1.03] ${className}`}>
      {label}
    </span>
  );
}
