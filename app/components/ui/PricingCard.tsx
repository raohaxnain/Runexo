import React from "react";

interface Feature {
  text: string;
  subtext?: string;
}

interface PricingCardProps {
  plan: string;
  price: string;
  duration: string;
  billText?: string;
  planInlude?: string;
  description: string;
  features: Feature[];
  buttonText: string;
  highlight?: boolean;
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

const PricingCard: React.FC<PricingCardProps> = ({
  plan,
  price,
  duration,
  description,
  billText,
  planInlude,
  features,
  buttonText,
  highlight = false,
  onClick,
}) => {
  return (
    <div
      className={`w-full p-[1] rounded-4xl pricing-card-bg transition-all duration-300 ${
        highlight ? "ring-2 ring-blue-400 scale-[1.02]" : ""
      }`}
    >
      <div className="w-full rounded-4xl p-8">
        <h5 className="text-lg font-inter font-medium text-white/60 mb-6">
          {plan}
        </h5>

        <div className="flex items-end gap-2 mb-3">
          <h3 className="text-5xl font-inter font-medium text-white">{price}</h3>
          <h4 className="text-sm font-inter font-medium text-white">
            {duration}
          </h4>
        </div>

        <p className="text-base font-medium text-white/60 tracking-tighter mb-8">
          {description}
        </p>

        <button
          onClick={onClick}
          className="w-full transition inner-shadow-xxl cursor-pointer h-10 rounded-xl flex items-center justify-center text-black text-center font-inter font-bold bg-white hover:bg-gray-200"
        >
          {buttonText}
        </button>

        <p className="text-sm text-white/40 text-center font-inter mt-3">
          {billText}
        </p>

        <div className="h-[1] w-full bg-white/10 mt-8"></div>

        <h4 className="text-base font-medium font-inter text-white my-6">
          {planInlude}
        </h4>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3">
              <CheckIcon />
              <p className="text-sm text-white/60 font-medium font-inter">
                {feature.text}{" "}
                {feature.subtext && (
                  <span className="text-[10px]">({feature.subtext})</span>
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PricingCard;
