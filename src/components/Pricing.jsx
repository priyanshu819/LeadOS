import { HiCheck } from "react-icons/hi";
import { motion } from "motion/react";
const plans = [
  {
    id: 1,
    name: "Free",
    price: "0",
    description: "Perfect for beginners.",
    popular: false,
    features: [
      "50 leads per month",
      "Basic CRM",
      "1 active campaign",
      "Basic analytics"
    ]
  },
  {
    id: 2,
    name: "Pro",
    price: "999",
    description: "For growing affiliate marketers.",
    popular: true,
    features: [
      "2,000 leads per month",
      "AI lead scoring",
      "10 active campaigns",
      "AI chatbot",
      "Automated follow-ups"
    ]
  },
  {
    id: 3,
    name: "Business",
    price: "2,499",
    description: "For teams and agencies.",
    popular: false,
    features: [
      "10,000 leads per month",
      "Advanced CRM",
      "50 active campaigns",
      "Advanced AI automation",
      "Priority support"
    ]
  }
];
function Pricing() {
  return (
    <section
      id="pricing"
      className="py-16 md:py-24 px-4 bg-white overflow-x-hidden"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl md:text-5xl font-bold text-center text-slate-900">
          Simple, Transparent Pricing
        </h2>

        <p className="text-center text-slate-600 mt-4">
          Choose the right plan for your affiliate business.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">

          {plans.map((plan, index) => (

            <motion.div
              key={plan.id}

              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15
              }}

              className={`relative flex flex-col bg-yellow-100 p-8 rounded-2xl border-2 
                ${plan.popular
                  ? "border-indigo-600 shadow-lg"
                  : "border-red-700"
                }`}
            >

              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-sm whitespace-nowrap">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl font-bold text-black">
                {plan.name}
              </h3>

              <p className="text-slate-600 mt-2">
                {plan.description}
              </p>

              <div className="mt-6">
                <span className="text-4xl font-bold">
                  ₹{plan.price}
                </span>

                <span className="text-slate-500">
                  /month
                </span>
              </div>

              <hr className="my-6 border-slate-200" />

              <ul className="space-y-4 mb-8">

                {plan.features.map((feature) => (

                  <li
                    key={feature}
                    className="flex items-center gap-3 text-black"
                  >
                    <HiCheck className="text-blue-700 text-xl shrink-0" />

                    {feature}

                  </li>

                ))}

              </ul>

              <a
                href="/register"
                className={`mt-auto block text-center py-3 rounded-xl font-semibold transition-colors
                  ${plan.popular
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "border border-red-600 text-red-700 hover:bg-indigo-50"
                  }`}
              >
                Get Started
              </a>

            </motion.div>

          ))}

        </div>
      </div>
    </section>
  );
}

export default Pricing;