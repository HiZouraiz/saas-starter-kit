import StatsCard from "@/components/StatsCard";

const stats = [
  { title: "Total Revenue", value: "$12,450", trend: "+12.5%" },
  { title: "Active Users", value: "1,234", trend: "+8.2%" },
  { title: "Subscriptions", value: "342", trend: "+3.1%" },
  { title: "Churn Rate", value: "2.4%", trend: "-0.5%" },
];

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Welcome back. Here&apos;s an overview of your SaaS.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {["New user signed up", "Subscription upgraded to Pro", "Team member invited", "Payment received"].map(
              (activity, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0"
                >
                  <span className="text-sm">{activity}</span>
                  <span className="text-xs text-gray-400">
                    {i + 1}h ago
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition text-sm">
              Invite team member
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition text-sm">
              Upgrade plan
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition text-sm">
              View API docs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
