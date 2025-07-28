import React from "react";

function Pricing() {
  const plans = [
    {
      title: "Basic",
      price: "$9",
      features: [
        "Access to 10 courses",
        "Community support",
        "Limited resources",
      ],
      bg: "bg-white",
      text: "text-gray-800",
      border: "border-gray-300",
    },
    {
      title: "Pro",
      price: "$29",
      features: [
        "Access to all courses",
        "Certificate of completion",
        "1-on-1 Mentor support",
        "Downloadable resources",
      ],
      bg: "bg-green-600",
      text: "text-white",
      border: "border-green-600",
    },
    {
      title: "Team",
      price: "$99",
      features: [
        "Unlimited access for 5 users",
        "Team performance tracking",
        "Priority support",
      ],
      bg: "bg-white",
      text: "text-gray-800",
      border: "border-gray-300",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold text-green-700 mb-4">Our Pricing Plans</h1>
        <p className="text-gray-600 text-lg">Choose the plan that suits your learning goals</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`p-8 rounded-xl shadow-lg border ${plan.bg} ${plan.text} ${plan.border}`}
          >
            <h2 className="text-2xl font-bold mb-2">{plan.title}</h2>
            <p className="text-4xl font-bold mb-6">{plan.price}<span className="text-lg font-medium">/month</span></p>
            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center">
                  <span className="text-green-500 mr-2">✔</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className={`mt-4 px-6 py-2 rounded-full font-medium transition ${
              plan.bg === "bg-green-600"
                ? "bg-white text-green-600 hover:bg-green-100"
                : "bg-green-600 text-white hover:bg-green-700"
            }`}>
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pricing;
