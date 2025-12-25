import React from "react";

interface FeatureCardProps {
     icon: string;
     title: string;
     description: string;
     maxWidth?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
     icon,
     title,
     description,
     maxWidth = "max-w-[244px]",
}) => {
     return (
          <div className="shadow-3xl text-center p-8 bg-gradient relative z-10 rounded-[16]">
               <div className="w-10 h-10 flex items-center justify-center mx-auto rounded-[10px] icon-bg">
                    <img src={icon} alt={title} />
               </div>
               <h4 className="text-base font-normal mt-8 mb-4 text-white leading-[22px]">
                    {title}
               </h4>
               <p
                    className={`text-sm text-white/40 leading-[18px] font-normal ${maxWidth} mx-auto`}
               >
                    {description}
               </p>
               <div className="absolute mask top-0 left-0 -z-10 w-full h-full">
                    <div className="bg-[url(/images/card-bg2.png)] bg-center w-full h-full bg-size-[267.5px_auto] bg-repeat"></div>
               </div>
          </div>
     );
};

export default FeatureCard;
