import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "99",
    period: "month",
    features: [
      "10GB Storage",
      "100GB Bandwidth",
      "1 Database",
      "Free SSL Certificate",
      "Email Support",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "199",
    period: "month",
    features: [
      "50GB Storage",
      "Unlimited Bandwidth",
      "Unlimited Databases",
      "Free SSL Certificate",
      "24/7 Priority Support",
      "Daily Backups",
      "Free CDN",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "499",
    period: "month",
    features: [
      "Unlimited Storage",
      "Unlimited Bandwidth",
      "Dedicated Servers",
      "Advanced SSL Certificate",
      "Personal Account Manager",
      "99.99% Uptime Guarantee",
      "Advanced Analytics",
      "Custom API Access",
    ],
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section className="py-20 container-custom">
      <div className="text-center mb-12">
        <h2 className="text-4xl lg:text-5xl font-bold mb-4">
          Plans That Fit{" "}
          <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Your Needs
          </span>
        </h2>
        <p className="text-xl text-gray-600">
          Choose the perfect plan for your project and get 20% off with annual
          billing
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative rounded-2xl bg-white shadow-lg overflow-hidden transition-all hover:scale-105 ${
              plan.popular ? "border-2 border-blue-500 shadow-xl" : ""
            }`}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 bg-blue-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
                Most Popular
              </div>
            )}
            <div className="p-8">
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">${plan.price}</span>
                <span className="text-gray-600">/{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-lg font-semibold transition-all cursor-pointer  ${
                  plan.popular
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                }`}
              >
                Choose Plan
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
