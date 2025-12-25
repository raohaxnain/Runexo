import React, { ReactNode } from "react";

interface CardProps {
     title: string;
     description: string;
     children?: ReactNode;
     className?: string;
}

const Card: React.FC<CardProps> = ({ title, description, children, className }) => {
     return (
          <div className={`shadow-3xl overflow-hidden md:p-8 p-6 card-bg rounded-[16] ${className || ""}`}>
               <h4 className="md:text-[28px] text-xl text-white font-medium mb-4 md:leading-[30px] leading-[26px] md:tracking-[-1.12px]">
                    {title}
               </h4>
               <p className="text-sm font-bold leading-[17px] text-white/40">{description}</p>
               {children && <div className="mt-10 w-fit mx-auto">{children}</div>}
          </div>
     );
};

export default Card;
