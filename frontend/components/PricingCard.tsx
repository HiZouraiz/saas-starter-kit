import Link from "next/link";

interface PricingCardProps {
  name: string;
  price: number;
  interval: "mo" | "yr";
  features: string[];
  cta: string;
  popular: boolean;
}

export default function PricingCard({
  name,
  price,
  interval,
  features,
  cta,
  popular,
}: PricingCardProps) {
  return (
    <div
      className={`relative bg-white dark:bg-gray-800 rounded-2xl border p-8 flex flex-col ${
        popular
          ? "border-blue-600 shadow-lg shadow-blue-600/10 scale-105"
          : "border-gray-200 dark:border-gray-700"
      }`}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-lg font-semibold">{name}</h3>
        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-4xl font-bold">${price}</span>
          <span className="text-gray-500 dark:text-gray-400">/{interval}</span>
        </div>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm">
            <svg
              className="w-5 h-5 text-green-500 shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-gray-600 dark:text-gray-300">{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href="/register"
        className={`block text-center py-2.5 rounded-lg font-medium transition ${
          popular
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
        }`}
      >
        {cta}
      </Link>
    </div>
  );
}
