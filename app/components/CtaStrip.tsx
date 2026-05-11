import Link from "next/link";

export default function CtaStrip() {
  return (
    <section className="bg-indigo-600 py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Start understanding your users today.
        </h2>
        <p className="text-indigo-200 text-lg mb-10">
          Free 14-day trial. No credit card required.
        </p>
        <Link
          href="#"
          className="inline-block bg-white text-indigo-600 text-sm font-semibold px-8 py-3 rounded-lg hover:bg-indigo-50 transition-colors"
        >
          Get started free
        </Link>
      </div>
    </section>
  );
}