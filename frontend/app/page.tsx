import PricingCard from "@/components/PricingCard";
import Link from "next/link";

const features = [
  {
    title: "Authentication",
    description: "Secure email/password auth powered by Supabase with JWT tokens.",
  },
  {
    title: "Subscription Billing",
    description: "Stripe integration with checkout, customer portal, and webhooks.",
  },
  {
    title: "Team Management",
    description: "Invite members, assign roles, and manage team workspaces.",
  },
  {
    title: "Dashboard",
    description: "Pre-built dashboard with stats cards, charts, and navigation.",
  },
  {
    title: "API Documentation",
    description: "Auto-generated Swagger docs for every backend endpoint.",
  },
  {
    title: "Type Safety",
    description: "End-to-end TypeScript with Prisma ORM for data access.",
  },
];

const plans = [
  {
    name: "Free",
    price: 0,
    interval: "mo" as const,
    features: [
      "1 team member",
      "3 projects",
      "1 GB storage",
      "1,000 API requests/mo",
      "Community support",
      "Basic analytics",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: 29,
    interval: "mo" as const,
    features: [
      "5 team members",
      "25 projects",
      "50 GB storage",
      "50,000 API requests/mo",
      "Email support",
      "Advanced analytics",
      "Custom domain",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: 99,
    interval: "mo" as const,
    features: [
      "Unlimited team members",
      "Unlimited projects",
      "500 GB storage",
      "Unlimited API requests",
      "Priority 24/7 support",
      "Advanced analytics",
      "Custom domain",
      "SSO",
      "99.9% SLA",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <span className="text-xl font-bold">SaaS Starter Kit</span>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="text-sm bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-lg font-medium hover:opacity-90"
            >
              Sign up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6">
            Launch your SaaS
            <br />
            <span className="text-blue-600">in days, not months</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Production-ready boilerplate with authentication, billing, team
            management, and a beautiful dashboard. Everything you need to ship
            fast.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/register"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Get Started Free
            </Link>
            <a
              href="https://github.com/zouraiz-khan/saas-starter-kit"
              className="border border-gray-300 dark:border-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-900 transition"
            >
              View on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything you need to ship
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700"
              >
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
            Start free and scale as you grow. No hidden fees.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-blue-600 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            Ready to launch your SaaS?
          </h2>
          <p className="text-blue-100 mb-8">
            Join hundreds of developers who ship faster with SaaS Starter Kit.
          </p>
          <Link
            href="/register"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-blue-50 transition"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 py-8 px-4 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} SaaS Starter Kit. All rights reserved.
      </footer>
    </div>
  );
}
