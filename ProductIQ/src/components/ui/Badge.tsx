import { cn } from '@/utils/cn';

interface BadgeProps {
  level: string;
  className?: string;
}

const levelColors: Record<string, string> = {
  'Product Expert': 'bg-gradient-to-r from-amber-400 to-yellow-500 text-amber-900',
  'Advanced PM': 'bg-gradient-to-r from-emerald-400 to-green-500 text-emerald-900',
  'Intermediate PM': 'bg-gradient-to-r from-blue-400 to-cyan-500 text-blue-900',
  'Developing PM': 'bg-gradient-to-r from-purple-400 to-violet-500 text-purple-900',
  'Beginner PM': 'bg-gradient-to-r from-gray-400 to-slate-500 text-gray-900',
};

export function Badge({ level, className }: BadgeProps) {
  const colorClass = levelColors[level] || 'bg-gray-100 text-gray-800';

  return (
    <span
      className={cn(
        'inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold shadow-lg animate-scale-in',
        colorClass,
        className
      )}
    >
      <svg
        className="w-4 h-4 mr-2"
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z"
          clipRule="evenodd"
        />
      </svg>
      {level}
    </span>
  );
}