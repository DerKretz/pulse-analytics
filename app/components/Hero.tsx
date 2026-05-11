import Link from "next/link";
import { Check } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-indigo-50 overflow-hidden py-20 px-6">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(#6366f120 1px, transparent 1px), linear-gradient(to right, #6366f120 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-300 opacity-20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Left column */}
          <div className="flex-1 max-w-xl">
            <div className="inline-block bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-6 tracking-wide uppercase">
              Now in public beta
            </div>
            <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
              Know exactly why users drop off
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed mb-10">
              Pulse gives product teams the behavioral analytics they need to build what users actually want. No SQL required.
            </p>
            <div className="flex items-center gap-4 mb-8">
              <Link
                href="#"
                className="bg-indigo-600 text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Start free trial
              </Link>
              <Link
                href="#"
                className="text-sm font-semibold text-gray-700 border border-gray-300 bg-white px-6 py-3 rounded-lg hover:border-gray-400 transition-colors"
              >
                Book a demo
              </Link>
            </div>
            <div className="flex items-center gap-6">
              {["No credit card required", "14-day free trial", "Cancel anytime"].map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  <Check className="w-3.5 h-3.5 text-indigo-500" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right column — dashboard mockup */}
          <div className="flex-1 w-full">
            <div
              className="rounded-2xl border border-gray-200 bg-gray-950 overflow-hidden shadow-2xl"
              style={{ transform: "perspective(1000px) rotateY(-4deg) rotateX(2deg)" }}
            >
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-3 text-xs text-gray-500 font-mono">pulse.app / dashboard</span>
              </div>
              <div className="p-6 grid grid-cols-3 gap-4">
                <div className="bg-gray-900 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-1">Monthly Active Users</p>
                  <p className="text-2xl font-bold text-white">84,210</p>
                  <p className="text-xs text-green-400 mt-1">+12.4% vs last month</p>
                </div>
                <div className="bg-gray-900 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-1">Avg. Session Length</p>
                  <p className="text-2xl font-bold text-white">4m 32s</p>
                  <p className="text-xs text-green-400 mt-1">+0.8% vs last month</p>
                </div>
                <div className="bg-gray-900 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-1">Funnel Completion</p>
                  <p className="text-2xl font-bold text-white">38.7%</p>
                  <p className="text-xs text-red-400 mt-1">-2.1% vs last month</p>
                </div>
                <div className="col-span-3 bg-gray-900 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-3">User Drop-off by Step</p>
                  <div className="flex items-end gap-2" style={{ height: "80px" }}>
                    {[95, 78, 61, 45, 38, 29, 18].map((val, i) => (
                      <div key={i} className="flex-1 flex flex-col justify-end items-center gap-1">
                        <span className="text-xs text-gray-500">{val}%</span>
                        <div
                          className="w-full rounded-sm bg-indigo-500"
                          style={{ height: `${val * 0.5}px` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-span-2 bg-gray-900 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-3">Retention by Cohort</p>
                  <div className="grid grid-cols-4 gap-1">
                    {[100,72,58,41,100,68,51,38,100,74,60,44,100,70,55,40].map((val, i) => (
                      <div
                        key={i}
                        className="h-6 rounded-sm flex items-center justify-center"
                        style={{ backgroundColor: `rgba(99,102,241,${val / 100 * 0.8 + 0.1})` }}
                      >
                        <span className="text-xs text-white font-medium">{val}%</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-900 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-3">Top Events</p>
                  {[["page_view", "12.4k"], ["btn_click", "8.1k"], ["form_submit", "2.3k"]].map(([name, count]) => (
                    <div key={name} className="flex justify-between items-center mb-2">
                      <span className="text-xs text-gray-400 font-mono">{name}</span>
                      <span className="text-xs text-white font-semibold">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}