import { Plus, Receipt } from "lucide-react";

interface NoExpensesProps {
  openModal: () => void;
}

export default function NoExpenses({ openModal }: NoExpensesProps) {
  return (
    <div className="w-full bg-[#0D1014] flex justify-center rounded-xl border border-[#26292E]">
      <div className="flex flex-col justify-center items-center gap-3 p-10 max-w-sm">
        <div
          className={`bg-primary/20 text-primary p-3 rounded-2xl mr-2 w-fit`}
        >
          <Receipt size={26} />
        </div>
        <h3 className="font-semibold">No expenses yet</h3>
        <span className="text-sm text-center text-text-secondary">
          Registry your first transaction to start tracking your expenses.
        </span>

        <button
          onClick={openModal}
          className="
            flex items-center justify-center bg-primary
            text-black text-sm font-medium
            px-3 py-3 rounded-2xl gap-2 mt-4
            hover:bg-button-principal/90 transition-all 
            shadow-lg shadow-button-principal/25
            duration-200 cursor-pointer
          "
        >
          <Plus size={16} />
          Create Expense
        </button>
      </div>
    </div>
  );
}
