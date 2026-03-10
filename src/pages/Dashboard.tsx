import { Calendar, TrendingUp } from "lucide-react";
import SectionCards from "../components/dashboard/SectionCards";


export default function Dashboard() {
  return (
    <div className="min-h-full text-white flex flex-col gap-8">
      <div className="flex justify-between flex-col  md:flex-row">
        <div className="flex flex-col gap-1 ">
          <div className="flex items-center gap-2 text-text-secondary">
            <Calendar size={16} />
            <span className="text-sm">February 2026</span>
          </div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <span className="text-text-secondary">
            Track your spending and budget performance
          </span>
        </div>
        <div className="flex flex-col justify-between mt-3">
          <div
            className="flex items-center gap-2 border 
            border-[#043A29] bg-[#051916] 
            text-[#00BF76] py-2 px-4 rounded-2xl mt-auto"
          >
            <TrendingUp size={18} />
            <span className="font-medium text-sm">On track this month</span>
          </div>
        </div>
      </div>

      {/* Cards */}
      <SectionCards />
    </div>
  );
}
