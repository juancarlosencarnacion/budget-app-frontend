import { ArrowUpRight, Plus } from "lucide-react";
import { formatCurrency } from "../util/utilities";
import type { ExpenseResponse, RecordsByDate } from "../types/expense.types";
import { useQuery } from "@tanstack/react-query";
import { getRecordsByDate } from "../api/expense.api";
import ExpenseSection from "../components/expenses/ExpenseSection";
import { useEffect, useMemo, useState } from "react";
import ExpenseModal from "../components/expenses/ExpenseModal";
import NoExpenses from "../components/expenses/NoExpenses";

type SortedRecords = [string, ExpenseResponse[]][];

export default function Expenses() {
  const [showModal, setShowModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState<ExpenseResponse | null>(
    null,
  );

  const { data: recordsByDate = {}, isLoading: isLoadingRecordsByDate } =
    useQuery<RecordsByDate>({
      queryKey: ["recordsByDate"],
      queryFn: getRecordsByDate,
    });

  const sortedRecords = useMemo(() => {
    return Object.entries(recordsByDate).sort(
      ([dateA], [dateB]) =>
        new Date(dateB).getTime() - new Date(dateA).getTime(),
    );
  }, [recordsByDate]);

  const expensesTotal = (data: SortedRecords) => {
    return data.reduce(
      (total, [, records]) =>
        total + records.reduce((sum, item) => sum + item.amount, 0),
      0,
    );
  };

  const totalExpenses: number = expensesTotal(sortedRecords);

  function handleEdit(expense: ExpenseResponse) {
    setEditingExpense(expense);
    setShowModal(true);
  }

  function handleCloseModal() {
    setShowModal(false);
    setEditingExpense(null);
  }

  useEffect(() => {
    console.log("sortedRecords: ", sortedRecords);
    console.log("totalExpenses: ", totalExpenses);
  }, [sortedRecords, totalExpenses]);

  if (isLoadingRecordsByDate) {
    return <div className="text-white">Loading...</div>;
  }

  return (
    <div className="text-white flex flex-col gap-5">
      {/* Modal */}
      {showModal && (
        <ExpenseModal expense={editingExpense} closeModal={handleCloseModal} />
      )}

      {/* Title Section */}
      <section className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="w-full">
          <h1 className="text-3xl font-bold">Expenses</h1>
          <span className="text-text-secondary">
            Track and manage your daily spending
          </span>
        </div>

        <div className="flex flex-col gap-5 w-full sm:items-end">
          <button
            onClick={() => setShowModal((prev) => !prev)}
            className="
            flex items-center justify-center bg-primary
            text-black text-sm font-medium
            px-3 py-3 rounded-2xl gap-2 
            w-full sm:w-40
            hover:bg-button-principal/90 transition-all 
            shadow-lg shadow-button-principal/25 mt-auto
            duration-200 cursor-pointer
          "
          >
            <Plus size={16} />
            New Expense
          </button>
          <div
            className="
            flex items-center justify-center bg-[#181B1F]
            text-sm border border-white/10
            px-4 py-2 rounded-2xl gap-2 
            mt-auto w-50
          "
          >
            <ArrowUpRight size={16} className="text-red-600" />
            <span className="text-text-secondary">Total:</span>
            <span className="font-semibold text-white">
              {formatCurrency(totalExpenses)}
            </span>
          </div>
        </div>
      </section>

      {/* Main */}
      <section>
        {sortedRecords.length > 0 ? (
          <ExpenseSection
            dataRecords={sortedRecords}
            totalExpenses={totalExpenses}
            onEdit={handleEdit}
            openModal={() => setShowModal(true)}
          />
        ) : (
          <NoExpenses openModal={() => setShowModal(true)} />
        )}
      </section>
    </div>
  );
}
