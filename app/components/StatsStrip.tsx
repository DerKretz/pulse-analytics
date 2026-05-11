export default function StatsStrip() {
  const stats = [
    { value: "10,000+", label: "Product teams" },
    { value: "2B+", label: "Events tracked monthly" },
    { value: "4.9 / 5", label: "Average rating on G2" },
    { value: "SOC 2", label: "Type II certified" },
  ];

  return (
    <section className="bg-white border-b border-gray-100 py-14 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-4xl font-bold text-indigo-600 mb-2">{stat.value}</p>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}