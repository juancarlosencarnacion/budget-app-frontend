import { Ellipsis, Pencil, Receipt, Trash2 } from "lucide-react";
import { formatCurrency } from "../../util/utilities";
import { SECTION_CONFIG } from "../../types/category.types";
import { useEffect, useRef, useState } from "react";
import type { ExpenseItemProps } from "../../types/expense.types";

export default function ExpenseItem({
  description,
  category,
  amount,
  onEdit,
  onDelete,
  className,
}: ExpenseItemProps) {
  const { textColor, bgColor } = SECTION_CONFIG[category.categoryType];

  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // cerrar al hacer click fuera
  useEffect(() => {
    if (!openMenu) return;

    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openMenu]);

  return (
    <div className={`flex justify-between items-center p-5 bg-[#0C0F12] hover:bg-[#0F1216] gap-2 ${className}`}>
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {/* Icon */}
        <div className={`${bgColor} rounded-xl p-2 shrink-0`}>
          <Receipt size={18} className={`${textColor}`} />
        </div>

        {/* Description and category */}
        <div className="flex flex-col items-start min-w-0">
          <h4 className="truncate w-full text-sm sm:text-base">
            {description}
          </h4>
          <span
            className={`text-xs ${textColor} ${bgColor} px-2 rounded-full max-w-full`}
          >
            {category.name}
          </span>
        </div>
      </div>

      {/* Right side */}
      <div ref={menuRef} className="relative">
        <div className="flex items-center">
          {/* Amount */}
          <span className="text-sm sm:text-base">
            -{formatCurrency(amount)}
          </span>

          <button
            className="hover:bg-primary hover:text-white text-text-secondary p-2 rounded-xl transition-colors cursor-pointer"
            onClick={() => setOpenMenu((prev) => !prev)}
          >
            <Ellipsis
              className=" hover:text-white transition-colors"
              size={16}
            />
          </button>
        </div>

        {/* Menu */}
        {openMenu && (
          <div className="absolute right-0 mt-2 z-40 w-40 border border-[#26292E] bg-[#0D1014] p-1 rounded-lg flex flex-col">
            <button
              className="flex text-sm items-center gap-2 hover:bg-primary py-2 px-2 rounded-lg transition-all"
              onClick={() => {
                onEdit();
                setOpenMenu(false);
              }}
            >
              <Pencil size={18} className="text-text-secondary" />
              <span>Edit</span>
            </button>

            <button
              className="flex text-sm items-center gap-2 hover:bg-primary py-2 px-2 rounded-lg transition-all"
              onClick={() => {
                onDelete();
                setOpenMenu(false);
              }}
            >
              <Trash2 size={18} className="text-text-secondary" />
              <span className="text-red-700">Delete</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
