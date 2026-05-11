import Nav from "@/app/components/Nav";
import CtaStrip from "@/app/components/CtaStrip";
import Footer from "@/app/components/Footer";
import { TrendingDown, PlayCircle, Users, Zap, BarChart2, LayoutDashboard } from "lucide-react";

const primaryFeatures = [
  {
    icon: TrendingDown,
    label: "Funnel Analysis",
    headline: "See exactly where you are losing users",
    description:
      "Map every step of your critical user flows and identify the precise moment users abandon. Filter by plan, channel, or device to find patterns that drive real fixes.",
    stats: [
      { label: "Avg. drop-off identified", value: "Step 3" },
      { label: "Time to first insight", value: "< 1 day" },
      { label: "Funnels per workspace", value: "Unlimited" },
    ],
  },
  {
    icon: PlayCircle,
    label: "Session Replays",
    headline: "Watch what your users actually do",
    description:
      "Stop guessing why users leave. Watch anonymized session recordings filtered by behavior, rage clicks, or funnel drop-off. Connect the data to the moment it happened.",
    stats: [
      { label: "Retention period", value: "90 days" },
      { label: "Privacy compliant", value: "GDPR ready" },
      { label: "Auto-captured", value: "No tagging" },
    ],
  },
  {
    icon: Users,
    label: "Cohort Tracking",
    headline: "Group users by behavior, not just signup date",
    description:
      "Build cohorts from any combination of events, properties, or actions. Track how each group retains, converts, and expands over time. Share with your team in one click.",
    stats: [
      { label: "Cohort types", value: "Behavioral" },
      { label: "Lookback window", value: "24 months" },
      { label: "Export formats", value: "CSV, API" },
    ],
  },
];

const secondaryFeatures = [
  {
    icon: Zap,
    title: "Event Autocapture",
    description:
      "Instrument your product in minutes, not weeks. Pulse captures clicks, pageviews, and form interactions automatically from day one.",
  },
  {
    icon: BarChart2,
    title: "Retention Reports",
    description:
      "Understand which features drive users back. Build retention curves by cohort and identify the actions that predict long-term engagement.",
  },
  {
    icon: LayoutDashboard,
    title: "Team Dashboards",
    description:
      "Share insights across product, marketing, and growth. Build shared views, set alerts, and keep every team aligned on what matters.",
  },
];

function MockPanel({ index }: { index: number }) {
  const panels = [
    // Funnel
    <div key="funnel" className="p-6 space-y-3">
      <p className="text-xs text-gray-500 mb-4">Signup to Activation Funnel</p>
      {[
        { label: "Visited signup page", pct: 100, count: "12,400" },
        { label: "Completed registration", pct: 74, count: "9,176" },
        { label: "Verified email", pct: 61, count: "7,564" },
        { label: "Connected data source", pct: 38, count: "4,712" },
        { label: "Created first funnel", pct: 22, count: "2,728" },
      ].map((step) => (
        <div key={step.label}>
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>{step.label}</span>
            <span>{step.count}</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div
              className="bg-indigo-500 h-2 rounded-full"
              style={{ width: `${step.pct}%` }}
            />
          </div>
        </div>
      ))}
    </div>,
    // Session replay
    <div key="replay" className="p-6">
      <p className="text-xs text-gray-500 mb-4">Recent Sessions</p>
      <div className="space-y-3">
        {[
          { user: "user_8821", duration: "4m 12s", events: 38, dropped: true },
          { user: "user_4402", duration: "9m 55s", events: 91, dropped: false },
          { user: "user_1193", duration: "1m 04s", events: 12, dropped: true },
          { user: "user_7731", duration: "6m 30s", events: 57, dropped: false },
        ].map((session) => (
          <div
            key={session.user}
            className="flex items-center justify-between bg-gray-800 rounded-lg px-4 py-3"
          >
            <span className="text-xs font-mono text-gray-300">{session.user}</span>
            <span className="text-xs text-gray-500">{session.duration}</span>
            <span className="text-xs text-gray-500">{session.events} events</span>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                session.dropped
                  ? "bg-red-900 text-red-400"
                  : "bg-green-900 text-green-400"
              }`}
            >
              {session.dropped ? "Dropped" : "Converted"}
            </span>
          </div>
        ))}
      </div>
    </div>,
    // Cohort
    <div key="cohort" className="p-6">
      <p className="text-xs text-gray-500 mb-4">Retention by Signup Cohort</p>
      <div className="grid grid-cols-5 gap-1 text-center">
        {["Cohort", "Week 1", "Week 2", "Week 4", "Week 8"].map((h) => (
          <div key={h} className="text-xs text-gray-500 font-medium pb-2">{h}</div>
        ))}
        {[
          ["Jan", 100, 72, 54, 41],
          ["Feb", 100, 68, 49, 38],
          ["Mar", 100, 75, 58, 44],
          ["Apr", 100, 71, 52, 40],
        ].map(([month, ...vals]) => (
          <>
            <div key={`${month}-label`} className="text-xs text-gray-400 flex items-center justify-center">{month}</div>
            {(vals as number[]).map((val, i) => (
              <div
                key={i}
                className="h-8 rounded flex items-center justify-center text-xs text-white font-medium"
                style={{ backgroundColor: `rgba(99,102,241,${val / 100 * 0.8 + 0.1})` }}
              >
                {val}%
              </div>
            ))}
          </>
        ))}
      </div>
    </div>,
  ];
  return panels[index];
}

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <Nav />

      {/* Page hero */}
      <section className="bg-indigo-50 py-20 px-6 text-center border-b border-indigo-100">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Every tool your product team needs
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            Pulse brings together funnel analysis, session replays, cohort tracking, and more in one place. No stitching tools together.
          </p>
        </div>
      </section>

      {/* Primary features — alternating rows */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto space-y-32">
          {primaryFeatures.map((feature, i) => (
            <div
              key={feature.label}
              className={`flex flex-col lg:flex-row items-center gap-16 ${
                i % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Text side */}
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-6">
                  <feature.icon className="w-3.5 h-3.5" />
                  {feature.label}
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{feature.headline}</h2>
                <p className="text-gray-500 leading-relaxed mb-8">{feature.description}</p>
                <div className="grid grid-cols-3 gap-4">
                  {feature.stats.map((stat) => (
                    <div key={stat.label} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                      <p className="text-lg font-bold text-indigo-600 mb-1">{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mock panel side */}
              <div className="flex-1 w-full">
                <div className="rounded-2xl border border-gray-200 bg-gray-950 overflow-hidden shadow-2xl">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-3 text-xs text-gray-500 font-mono">pulse.app / {feature.label.toLowerCase().replace(" ", "-")}</span>
                  </div>
                  <MockPanel index={i} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Secondary features grid */}
      <section className="bg-gray-50 py-24 px-6 border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">And a lot more</h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              Everything you need to go from raw event data to confident product decisions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {secondaryFeatures.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-2xl border border-gray-100 p-8"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip />
      <Footer />
    </main>
  );
}