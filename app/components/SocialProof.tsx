export default function SocialProof() {
  const logos = [
    "Relova",
    "Trendio",
    "Stackform",
    "Novu",
    "Cipher",
    "Orion",
  ];

  return (
    <section className="border-y border-gray-100 bg-gray-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-sm font-medium text-gray-400 uppercase tracking-widest mb-10">
          Trusted by teams at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10">
          {logos.map((name) => (
            <span
              key={name}
              className="text-lg font-bold text-gray-300 tracking-tight"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}