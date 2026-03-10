import type { ReactNode } from "react";

interface CardProps {
  title: string;
  amount: number;
  label: string;
  children: ReactNode;
  iconColor: string;
  iconBg: string;
  gradient: string;
}

export default function Card({
  title,
  amount,
  label,
  children,
  iconColor,
  iconBg,
  gradient,
}: CardProps) {
  // const gradient = "from-chart-2/20 to-chart-2/5";
  return (
    <div
      className={`
        flex justify-between 
        p-5 rounded-3xl
        border border-white/5
        relative overflow-hidden
        transition
        duration-900
        ease-out

      `}
    >
      {/* Gradient background */}
      <div
        className={`absolute inset-0 bg-linear-to-br ${gradient} opacity-50 pointer-events-none`}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-2 text-text-secondary">
        <div className={`${iconBg} ${iconColor} p-3 rounded-2xl mr-2 w-fit`}>
          {children}
        </div>
        <span className="text-sm font-medium">{title}</span>
        <span className="text-2xl font-bold text-white">${amount}</span>
        <span className="text-sm">{label}</span>
      </div>

      {/* Right */}
      <div className="relative z-10">
        <span className="text-sm">+12%</span>
      </div>
    </div>
  );
}
