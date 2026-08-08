interface TechBadgeProps {
  label: string;
  className?: string;
}

export default function TechBadge({ label, className = '' }: TechBadgeProps) {
  return (
    <span className={`px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded font-medium ${className}`}>
      {label}
    </span>
  );
}
