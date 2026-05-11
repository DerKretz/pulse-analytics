import { Code, MousePointer, BarChart2 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Code,
    title: "Install in minutes",
    description:
      "Add one script tag or install our SDK. Pulse starts capturing events immediately with zero configuration required.",
  },
  {
    number: "02",
    icon: MousePointer,
    title: "Define what matters",
    description:
      "Tag the actions that drive your business. Signups, upgrades, feature adoption. No SQL, no data team required.",
  },
  {
    number: "03",
    icon: BarChart2,
    title: "Explore and act",
    description:
      "Slice your data by cohort, channel, or plan tier. Share dashboards with your team and ship with confidence.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-gray-50 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Up and running in one afternoon
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            No lengthy onboarding. No dedicated data engineer. Just clear answers about what your users are doing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="relative bg-white rounded-2xl border border-gray-100 p-8">
              <span className="text-6xl font-bold text-indigo-50 absolute top-6 right-6 leading-none select-none">
                {step.number}
              </span>
              <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center mb-6">
                <step.icon className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}