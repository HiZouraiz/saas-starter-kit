interface StatsCardProps {
  title: string;
  value: string;
  trend: string;
}

export default function StatsCard({ title, value, trend }: StatsCardProps) {
  const isPositive = trend.startsWith("+") || trend.startsWith("-0");
  const isNegativeTrend = trend.startsWith("-") && !trend.startsWith("-0");

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <div className="flex items-end justify-between mt-2">
        <p className="text-2xl font-bold">{value}</p>
        <span
          className={`flex items-center gap-1 text-sm font-medium ${
            isNegativeTrend
              ? "text-red-600 dark:text-red-400"
              : "text-green-600 dark:text-green-400"
          }`}
        >
          <svg
            className={`w-4 h-4 ${isNegativeTrend ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
          {trend}
        </span>
      </div>
    </div>
  );
}
