// components/HighlightedPricingCard.tsx
import React from "react";

interface Feature {
  text: string;
  subtext?: string;
}

interface HighlightedPricingCardProps {
  plan: string;
  price: string;
  duration: string;
  description: string;
  planInlude?: string;
  features: Feature[];
  buttonText: string;
  billingText?: string;
  onClick?: () => void;
}

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="rgba(255, 255, 255, 0.6)"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const HighlightedPricingCard: React.FC<HighlightedPricingCardProps> = ({
  plan,
  price,
  duration,
  description,
  planInlude,
  features,
  buttonText,
  billingText = "Billed monthly.",
  onClick,
}) => {
  return (
    <div className="w-full relative p-[1px] rounded-4xl">
  
      <div className="bg-[url(/images/bg-dots.png)] rounded-4xl absolute inset-0"></div>

  
      <div className="absolute inset-0 rounded-4xl top-0 left-0 bg-linear-to-b from-blue5/60 to-blue2"></div>


      <div className="relative z-10 w-full rounded-4xl p-8 h-full pricing-most-card">
      
        <h5 className="text-lg font-inter font-medium text-white/60 mb-6">
          {plan}
        </h5>

        <div className="flex items-end gap-2 mb-3">
          <h3 className="text-5xl font-inter font-medium text-white">
            {price}
          </h3>
          <h4 className="text-sm font-inter font-medium text-white">
            {duration}
          </h4>
        </div>

        <p className="text-base font-medium text-white/60 tracking-tighter mb-8">
          {description}
        </p>

        <button
          onClick={onClick}
          className="w-full inner-shadow-xxl cursor-pointer h-10 rounded-xl flex items-center justify-center text-black text-center font-inter font-bold bg-white hover:bg-gray-200"
        >
          {buttonText}
        </button>

        <p className="text-sm text-white/40 text-center font-inter mt-3">
          {billingText}
        </p>

        <div className="h-[1px] w-full bg-white/10 mt-8"></div>

        <h4 className="text-base font-medium font-inter text-white my-6">
          {planInlude}
        </h4>

        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3">
              <CheckIcon />
              <p className="text-sm text-white font-medium font-inter">
                {feature.text}{" "}
                {feature.subtext && (
                  <span className="text-[10px] text-white/60">
                    ({feature.subtext})
                  </span>
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HighlightedPricingCard;
