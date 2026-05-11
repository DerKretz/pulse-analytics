const testimonials = [
  {
    quote:
      "We cut our onboarding drop-off by 34% in six weeks. Pulse showed us exactly where users were getting stuck and we fixed it. Nothing else gave us that clarity.",
    name: "Sarah Chen",
    title: "Head of Product",
    company: "Stackform",
  },
  {
    quote:
      "Every analytics tool we tried required a data engineer to get anything useful out of it. Pulse is the first one our PMs actually use on their own.",
    name: "Marcus Webb",
    title: "VP of Growth",
    company: "Trendio",
  },
  {
    quote:
      "The cohort retention view alone was worth the switch. We identified a feature nobody was using and replaced it with something that became our top activation driver.",
    name: "Priya Nair",
    title: "Product Lead",
    company: "Relova",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Trusted by product teams that ship fast
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            From early-stage startups to Series B teams, Pulse fits the way modern product teams work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-gray-50 rounded-2xl border border-gray-100 p-8 flex flex-col justify-between"
            >
              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="text-xs font-bold text-indigo-600">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">
                    {t.title}, {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}