import Card from "./Card";

import { Wallet, TrendingDown, TrendingUp, PiggyBank } from "lucide-react";

const totalRemaining = 10

const cardsInfo = [
  {
    title: "Total Budget",
    amount: 980,
    label: "Monthly allocation",
    icon: Wallet,
    iconColor: "text-primary",
    iconBg: "bg-primary/20",
    gradient: "from-primary/20 to-primary/5",
  },
  {
    title: "Total Spent",
    amount: 865,
    label: "88% of budget used",
    icon: TrendingDown,
    iconColor: "text-chart-4",
    iconBg: "bg-chart-4/20",
    gradient: "from-chart-4/20 to-chart-4/5",
  },
  {
    title: "Remaining",
    amount: 115,
    label: "Available to spend",
    icon: TrendingUp,
    iconColor: totalRemaining >= 0 ? "text-success" : "text-destructive",
    iconBg: totalRemaining >= 0 ? "bg-success/20" : "bg-destructive/20",
    gradient: totalRemaining >= 0 ? "from-success/20 to-success/5" : "from-destructive/20 to-destructive/5",
  },
  {
    title: "Savings",
    amount: 300,
    label: "Savings & investments",
    icon: PiggyBank,
    iconColor: "text-chart-2",
    iconBg: "bg-chart-2/20",
    gradient: "from-chart-2/20 to-chart-2/5",
  },
];

export default function SectionCards() {
  return (
    <section
      className="
        w-full
        grid grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-4
        
      "
    >
      {cardsInfo.map((card, index) => (
        <Card 
          key={index}
          title={card.title} 
          amount={card.amount} 
          label={card.label}
          iconColor={card.iconColor}
          iconBg={card.iconBg}
          gradient={card.gradient}
        >
          <card.icon size={24}/>
        </Card>
      ))}
    </section>
  );
}
