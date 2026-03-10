import type { ReactNode } from "react";

export type CategoryType = "FIXED" | "VARIABLE" | "SAVINGS" | "INVESTMENT";

export interface CreateCategory {
  name: string;
  categoryType: CategoryType;
  monthlyBudget: number;
}

export interface CategoryRequest {
  name: string;
  categoryType: CategoryType;
  monthlyBudget: number;
}

export interface CategoryResponse {
  id: number;
  name: string;
  categoryType: CategoryType;
  monthlyBudget: number;
  userId: number;
  // createdAt: Date;
  // updatedAt: Date;
}

export interface SectionHeaderResponse {
  categoryType: CategoryType;
  categoriesAmount: number;
  totalBudget: number;
}

export type CategoriesGrouped = Partial<
  Record<CategoryType, CategoryResponse[]>
>;

export interface CategoryItemProps {
  categoryType: CategoryType;
  title: string;
  amount: number;
  onEdit: () => void | undefined;
  onDelete: () => void | undefined;
  className: string;
}

export interface SectionConfig {
  title: string;
  textColor: string
  color: string;
  bgColor: string;
}

export const SECTION_CONFIG: Record<CategoryType, SectionConfig> = {
  FIXED: {
    title: "Fixed",
    textColor: "text-chart-2",
    color: "bg-chart-2",
    bgColor: "bg-chart-2/20",
  },
  VARIABLE: {
    title: "Variable",
    textColor: "text-primary",
    color: "bg-primary",
    bgColor: "bg-primary/20",
  },
  SAVINGS: {
    title: "Savings",
    textColor: "text-[#DFA11A]",
    color: "bg-[#DFA11A]",
    bgColor: "bg-[#DFA11A]/20",
  },
  INVESTMENT: {
    title: "Investment",
    textColor: "text-[#7F82E8]",
    color: "bg-[#7F82E8]",
    bgColor: "bg-[#7F82E8]/20",
  },
};

export interface CategorySectionProps {
  categoryType: CategoryType;
  categoriesAmount: number;
  totalBudget: number;
  children: ReactNode;
}
