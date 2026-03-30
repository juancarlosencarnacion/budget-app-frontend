import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Receipt, Funnel } from "lucide-react";
import { getCategories } from "../../api/categories.api";
import ExpenseItem from "./ExpenseItem";
import ExpenseDateHeader from "./ExpenseDateHeader";
import type {
  ExpenseResponse,
  ExpenseSectionProps,
} from "../../types/expense.types";
import { useState } from "react";
import { deleteExpense } from "../../api/expense.api";

export default function ExpenseSection({
  dataRecords,
  transactionsCount,
  onEdit,
}: ExpenseSectionProps) {
  const labelExpenses =
    transactionsCount === 1
      ? `1 transaction`
      : transactionsCount != undefined
        ? `${transactionsCount} transactions`
        : "0 transactions";

  const { data } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const queryClient = useQueryClient();

  const [selectedCategory, setSelectedCategory] = useState<string>();

  const filteredRecords = dataRecords
    .map(([date, records]) => {
      const filteredExpenses = selectedCategory
        ? records.filter(
            (item) => item.category.id === Number(selectedCategory),
          )
        : records;

      return [date, filteredExpenses] as [string, ExpenseResponse[]];
    })
    .filter(([, records]) => records.length > 0);

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteExpense(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["recordsByDate"] }),
  });

  function handleDelete(id: number) {
    deleteMutation.mutate(id);
  }

  return (
    <div className="flex flex-col rounded-t-2xl rounded-b-2xl border border-white/10  bg-[#101317]">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-[#26292E] p-5">
        {/* left */}
        <div className="flex gap-2">
          <div className="flex items-center justify-center">
            <div className="bg-[#E62B34]/20 rounded-xl p-2">
              <Receipt size={18} className="text-[#E62B34]" />
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm">Transaction History</h4>
            <span className="text-text-secondary text-sm">{labelExpenses}</span>
          </div>
        </div>

        {/* right */}
        <div className="flex items-center gap-2">
          {/* Filter */}
          <Funnel size={14} />
          <select
            name=""
            id=""
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="text-xs p-2 rounded-2xl bg-[#05070B]"
          >
            <option value="">All Categories</option>
            {data?.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Body */}
      <div className="">
        {filteredRecords.map(([date, records]) => (
          <div key={date}>
            <ExpenseDateHeader dateExpense={date} />
            {records.map((item: ExpenseResponse, index) => (
              <ExpenseItem
                key={item.id}
                {...item}
                onEdit={() => onEdit(item)}
                onDelete={() => handleDelete(item.id)}
                className={
                  index === filteredRecords.length - 1 ? "rounded-b-2xl" : ""
                }
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
