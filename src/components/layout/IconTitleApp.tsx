// ICONS
import { Wallet } from "lucide-react";

export default function IconTitleApp() {
  return (
    <div className="flex items-center">
      <div className="bg-icon-bg border-icon-border border p-3 rounded-2xl mr-2">
        <Wallet className="text-icon-color" />
      </div>
      <h2 className="font-bold text-2xl">BudgetFlow</h2>
    </div>
  );
}
