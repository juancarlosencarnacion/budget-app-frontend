interface ExpenseDateaHeaderProps {
  dateExpense: string;
}

export default function ExpenseDateHeader({
  dateExpense,
}: ExpenseDateaHeaderProps) {
  return (
    <div className="py-3 px-5 bg-[#0F1216]">
      <span className="text-sm text-text-secondary font-medium">
        {dateExpense}
      </span>
    </div>
  );
}
