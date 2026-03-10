import { useState, useRef, useEffect } from "react";
import { Ellipsis, Pencil, Trash2 } from "lucide-react";
import {
  SECTION_CONFIG,
  type CategoryItemProps,
} from "../../types/category.types";
import { formatCurrency } from "../../util/utilities";

// function capitalize(text: string) {
//   return text.charAt(0).toUpperCase() + text.slice(1);
// }

export default function CategoryItem({
  categoryType,
  title,
  amount,
  onEdit,
  onDelete,
  className,
}: CategoryItemProps) {
  const { color } = SECTION_CONFIG[categoryType];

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
    <div
      className={`flex justify-between items-center gap-4 p-5 bg-[#0D1014] border-t border-white/10 ${className}`}
    > 
      <div className="flex items-center gap-2 flex-1 min-w-0">
        {/* Icon */}
        <div className={`${color} rounded-full h-9 w-2`} />
        <div className="min-w-0">
          <h4 className="truncate text-sm sm:text-base" title={title}>
            {title}
          </h4>
          <span className="text-text-secondary text-sm">Monthly budget</span>
        </div>
      </div>

      {/* Right side */}
      <div ref={menuRef} className="relative">
        <div className="flex items-center gap-3">
          <span className="text-sm sm:text-base">{formatCurrency(amount)}</span>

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
