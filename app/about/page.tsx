import Nav from "@/app/components/Nav";
import CtaStrip from "@/app/components/CtaStrip";
import Footer from "@/app/components/Footer";
import { Zap, Eye, Heart } from "lucide-react";

const team = [
  { name: "Daniel Park", title: "Co-founder, CEO", initial: "D" },
  { name: "Mia Torres", title: "Co-founder, CTO", initial: "M" },
  { name: "James Okafor", title: "Head of Product", initial: "J" },
  { name: "Lena Hoffmann", title: "Head of Design", initial: "L" },
  { name: "Ryan Castillo", title: "Lead Engineer", initial: "R" },
  { name: "Aisha Patel", title: "Head of Customer Success", initial: "A" },
];

const values = [
  {
    icon: Zap,
    title: "Speed over perfection",
    description:
      "We ship fast, learn faster, and fix things in the open. Waiting for perfect means waiting forever.",
  },
  {
    icon: Eye,
    title: "Radical transparency",
    description:
      "No black boxes. Not in our pricing, not in our roadmap, not in how we handle your data.",
  },
  {
    icon: Heart,
    title: "Customer obsession",
    description:
      "Every feature we build starts with a real problem a real product team is stuck on. Not the other way around.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <Nav />

      {/* Page hero */}
      <section className="bg-indigo-50 py-20 px-6 text-center border-b border-indigo-100">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Built by product people, for product people
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            We started Pulse because we were tired of analytics tools that required a data team to get anything useful out of them.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-2xl text-gray-700 leading-relaxed font-medium">
            Our mission is simple: give every product team the clarity they need to build things users actually want. No SQL. No data engineering degree. No excuses.
          </p>
          <p className="text-lg text-gray-500 leading-relaxed mt-6">
            Pulse was founded in 2021 by a team of former product managers and engineers who had spent years stitching together dashboards that nobody used. We knew there was a better way. So we built it.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="bg-gray-50 py-24 px-6 border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">The team</h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              A small team with a big focus on making analytics actually useful.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl border border-gray-100 p-8 flex items-center gap-5"
              >
                <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-indigo-600">
                    {member.initial}
                  </span>
                </div>
                <div>
                  <p className="text-base font-semibold text-gray-900">{member.name}</p>
                  <p className="text-sm text-gray-500">{member.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What we believe</h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              Three principles that shape every decision we make.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="p-8 rounded-2xl border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center mb-4">
                  <value.icon className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{value.description}</p>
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