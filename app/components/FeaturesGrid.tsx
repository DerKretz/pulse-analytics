import {
  TrendingDown,
  PlayCircle,
  Users,
  Zap,
  BarChart2,
  LayoutDashboard,
} from "lucide-react";

const features = [
  {
    icon: TrendingDown,
    title: "Funnel Analysis",
    description: "See where users fall off, step by step.",
  },
  {
    icon: PlayCircle,
    title: "Session Replays",
    description: "Watch real user sessions without the guesswork.",
  },
  {
    icon: Users,
    title: "Cohort Tracking",
    description: "Group users by behavior and track them over time.",
  },
  {
    icon: Zap,
    title: "Event Autocapture",
    description: "Instrument your product in minutes, not weeks.",
  },
  {
    icon: BarChart2,
    title: "Retention Reports",
    description: "Understand which features drive users back.",
  },
  {
    icon: LayoutDashboard,
    title: "Team Dashboards",
    description: "Share insights across product, marketing, and growth.",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Everything your product team needs
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            One platform to capture, analyze, and act on user behavior data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-2xl border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}