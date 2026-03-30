import { Plus } from "lucide-react";

import CategorySection from "../components/categories/CategorySection";
import CategoryItem from "../components/categories/CategoryItem";
import CategoryModal from "../components/categories/CategoryModal";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  deleteCategory,
  getCategoriesGrouped,
  getSectionHeaders,
} from "../api/categories.api";

import type {
  CategoriesGrouped,
  CategoryResponse,
} from "../types/category.types";

import NoCategories from "../components/categories/NoCategories";
import Loading from "../components/ui/Loading";

export default function Categories() {
  const [showModal, setShowModal] = useState(false);

  const { data: sectionHeaders, isLoading: isLoadingHeaders } = useQuery({
    queryKey: ["sectionHeaders"],
    queryFn: getSectionHeaders,
  });

  const { data: dataGrouped, isLoading: isLoadingGrouped } =
    useQuery<CategoriesGrouped>({
      queryKey: ["categoriesGrouped"],
      queryFn: getCategoriesGrouped,
    });

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteCategory,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["sectionHeaders"] });
      await queryClient.invalidateQueries({ queryKey: ["categoriesGrouped"] });
    },
  });

  const [editingCategory, setEditingCategory] =
    useState<CategoryResponse | null>(null);

  function handleEdit(category: CategoryResponse) {
    setEditingCategory(category);
    setShowModal(true);
  }

  function handleDelete(id: number) {
    deleteMutation.mutate(id);
  }

  if (isLoadingHeaders || isLoadingGrouped) {
    return <Loading />;
  }

  return (
    <div className="text-white flex flex-col gap-8">
      {showModal && (
        <CategoryModal
          category={editingCategory}
          closeModal={() => {
            setShowModal(false);
            setEditingCategory(null);
          }}
        />
      )}

      {/* Title Section */}
      <div className="flex justify-between flex-col sm:flex-row gap-4">
        <div>
          <h1 className="text-3xl font-bold">Categories</h1>
          <span className="text-text-secondary">
            Organize your budget into categories
          </span>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="
            flex items-center justify-center bg-primary
            text-black text-sm font-medium
            px-3 py-3 rounded-2xl gap-2 
            hover:bg-button-principal/90 transition-all 
            shadow-lg shadow-button-principal/25 mt-auto
            duration-200 cursor-pointer
          "
        >
          <Plus size={16} />
          New Category
        </button>
      </div>

      {/* Categories section */}
      {sectionHeaders && sectionHeaders.length > 0 ? (
        sectionHeaders?.map((section) => {
          const items = dataGrouped?.[section.categoryType] ?? [];

          return (
            <CategorySection
              key={section.categoryType}
              categoryType={section.categoryType}
              categoriesAmount={section.categoriesAmount}
              totalBudget={section.totalBudget}
            >
              {items.map((item, index) => {
                return (
                  <CategoryItem
                    key={item.id}
                    categoryType={item.categoryType}
                    title={item.name}
                    amount={item.monthlyBudget}
                    onEdit={() => handleEdit(item)}
                    onDelete={() => handleDelete(item.id)}
                    className={
                      index === items.length - 1 ? "rounded-b-2xl" : ""
                    }
                  />
                );
              })}
            </CategorySection>
          );
        })
      ) : (
        <NoCategories openModal={() => setShowModal(true)} />
      )}
    </div>
  );
}
