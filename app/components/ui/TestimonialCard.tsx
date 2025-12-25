import React from "react";

interface TestimonialCardProps {
     text: string;
     author: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ text, author }) => {
     return (
          <div className="shadow-3xl bg-[url(/images/card-bg3.png)] bg-cover bg-no-repeat bg-bottom-left lg:p-8 p-4 relative z-10 rounded-[16]">
               <p className="text-base text-white leading-5 font-normal max-w-[281px] mb-8">
                    “{text}”
               </p>
               <span className="block text-base font-normal leading-5 tracking-[-0.32px] text-white/60">
                    {author}
               </span>
          </div>
     );
};

export default TestimonialCard;
