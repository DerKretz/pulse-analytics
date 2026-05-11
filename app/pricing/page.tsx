import Nav from "@/app/components/Nav";
import CtaStrip from "@/app/components/CtaStrip";
import Footer from "@/app/components/Footer";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "Perfect for early-stage products getting their first insights.",
    cta: "Get started free",
    highlighted: false,
    features: [
      "Up to 1,000 monthly users",
      "30-day data retention",
      "3 funnels",
      "Event autocapture",
      "Email support",
    ],
  },
  {
    name: "Growth",
    price: "$49",
    period: "/mo",
    description: "For product teams ready to go deep on user behavior.",
    cta: "Start free trial",
    highlighted: true,
    features: [
      "Up to 10,000 monthly users",
      "12-month data retention",
      "Unlimited funnels",
      "Session replays",
      "Event autocapture",
      "Slack support",
    ],
  },
  {
    name: "Scale",
    price: "$149",
    period: "/mo",
    description: "For scaling teams that need enterprise-grade analytics.",
    cta: "Talk to sales",
    highlighted: false,
    features: [
      "Unlimited monthly users",
      "24-month data retention",
      "Everything in Growth",
      "Cohort tracking",
      "SSO / SAML",
      "Dedicated CSM",
    ],
  },
];

const faqs = [
  {
    question: "What counts as a monthly active user?",
    answer:
      "A monthly active user is any unique user who triggers at least one event in your Pulse workspace within a calendar month. Anonymous visitors tracked before identification also count.",
  },
  {
    question: "How many team seats are included?",
    answer:
      "All plans include unlimited team seats. There is no per-seat pricing. Invite your entire product, growth, and engineering team at no extra cost.",
  },
  {
    question: "Can I cancel at any time?",
    answer:
      "Yes. There are no long-term contracts. You can cancel your subscription at any time from your account settings. You will retain access until the end of your billing period.",
  },
  {
    question: "Is Pulse GDPR compliant?",
    answer:
      "Yes. Pulse is fully GDPR compliant. Session replays automatically mask sensitive fields. Data is stored in the EU by default. A DPA is available on request for Scale plan customers.",
  },
];

function cx(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

function PricingCard({ plan }: { plan: typeof plans[0] }) {
  const h = plan.highlighted;

  const wrapperClass = cx(
    "rounded-2xl border p-8 flex flex-col",
    h ? "bg-indigo-600 border-indigo-600 shadow-2xl scale-105" : "bg-white border-gray-100"
  );
  const labelClass = cx(
    "text-sm font-semibold uppercase tracking-widest mb-4",
    h ? "text-indigo-200" : "text-indigo-600"
  );
  const priceClass = cx("text-5xl font-bold", h ? "text-white" : "text-gray-900");
  const periodClass = cx("text-sm mb-2", h ? "text-indigo-200" : "text-gray-400");
  const descClass = cx("text-sm leading-relaxed mb-8", h ? "text-indigo-200" : "text-gray-500");
  const checkClass = cx("w-4 h-4 flex-shrink-0", h ? "text-indigo-200" : "text-indigo-500");
  const featureClass = cx("text-sm", h ? "text-white" : "text-gray-600");
  const ctaClass = cx(
    "w-full text-center text-sm font-semibold py-3 rounded-lg transition-colors",
    h ? "bg-white text-indigo-600 hover:bg-indigo-50" : "bg-indigo-600 text-white hover:bg-indigo-700"
  );

  return (
    <div className={wrapperClass}>
      <p className={labelClass}>{plan.name}</p>
      <div className="flex items-end gap-1 mb-4">
        <span className={priceClass}>{plan.price}</span>
        <span className={periodClass}>{plan.period}</span>
      </div>
      <p className={descClass}>{plan.description}</p>
      <ul className="space-y-3 mb-10 flex-1">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3">
            <Check className={checkClass} />
            <span className={featureClass}>{feature}</span>
          </li>
        ))}
      </ul>
      <a href="#" className={ctaClass}>{plan.cta}</a>
    </div>
  );
}

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <Nav />

      <section className="bg-indigo-50 py-20 px-6 text-center border-b border-indigo-100">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Simple pricing, no surprises
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            Start free. Scale as you grow. Cancel anytime.
          </p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-24 px-6 border-t border-gray-100">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Common questions
            </h2>
            <p className="text-lg text-gray-500">
              Everything you need to know before getting started.
            </p>
          </div>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="bg-white rounded-2xl border border-gray-100 p-8">
                <h3 className="text-base font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {faq.answer}
                </p>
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