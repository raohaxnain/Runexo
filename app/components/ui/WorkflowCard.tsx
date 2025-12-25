import React from "react";

interface WorkflowCardProps {
  title: string;
  price: string;
  specs: {
    vram: string;
    max: string;
    memory: string;
    performance: string;
  };
  active?: boolean;
  onClick?: () => void;
}

const WorkflowCard: React.FC<WorkflowCardProps> = ({
  title,
  price,
  specs,
  active = false,
}) => {
  return (
    <div className={`w-full p-[1] workflow-card-border rounded-2xl transition-all duration-300`}>
      <div className="flex-1 p-[23px] workflow-card-overlay rounded-2xl">
        <div className="w-full flex justify-between items-start">
          <div>
            <h4 className="text-base font-inter text-gray4 mb-3">{title}</h4>
            <h3 className="text-white font-semibold font-inter">{price}</h3>
          </div>
          <div
            className={`border ${
              active ? "border-gray7" : "border-gray7"
            } min-w-5 h-5 rounded-full transition-all duration-300`}
          ></div>
        </div>

        <div className="bg-gray5 h-[2] w-full my-4"></div>

        <div className="w-full">
          <div className="w-full flex items-center justify-between mb-4">
            <h4 className="text-gray6 text-sm">{specs.vram}</h4>
            <h4 className="text-gray6 text-sm">{specs.max}</h4>
          </div>
          <div className="w-full flex items-center justify-between">
            <h4 className="text-gray6 text-sm">{specs.memory}</h4>
            <h4 className="text-blue1 text-sm">{specs.performance}</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowCard;
