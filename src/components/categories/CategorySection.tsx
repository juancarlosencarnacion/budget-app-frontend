import { SECTION_CONFIG, type CategorySectionProps } from "../../types/category.types";
import { formatCurrency } from "../../util/utilities";

export default function CategorySection({
  categoryType,
  categoriesAmount,
  totalBudget,
  children,
}: CategorySectionProps) {
  const { title, color, bgColor } = SECTION_CONFIG[categoryType];

  const labelCategories =
    categoriesAmount === 1 ? `1 category` : `${categoriesAmount} categories`;

  return (
    <div className="flex flex-col rounded-2xl border border-white/10">
      <div className="bg-[#101317] rounded-t-2xl p-5 ">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            {/* Icon */}
            <div className={`${bgColor} rounded-2xl p-3.5`}>
              <div className={`rounded-full h-3 w-3 ${color}`} />
            </div>

            <div>
              <h3 className="font-bold">{title} Expenses</h3>
              <span className="text-text-secondary text-sm">
                {labelCategories}
              </span>
            </div>
          </div>

          <div className="flex flex-col items-end">
            <span className="text-sm text-text-secondary">Total Budget</span>
            <span className="font-medium">{formatCurrency(totalBudget)}</span>
          </div>
        </div>
      </div>
      {/* Items */}
      {children }
    </div>
  );
}
