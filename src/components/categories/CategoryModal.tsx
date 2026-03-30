import { FolderPlus, X } from "lucide-react";

import { useForm } from "react-hook-form";

import type {
  CategoryResponse,
  CategoryType,
  CreateCategory,
} from "../../types/category.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createCategory, updateCategory } from "../../api/categories.api";

import { SECTION_CONFIG } from "../../types/category.types";
import { useEffect } from "react";
// import { toast } from "sonner";
import { handleApiError } from "../../util/utilities";

interface ModalProps {
  category?: CategoryResponse | null;
  closeModal: () => void;
}

export default function CategoryModal({ category, closeModal }: ModalProps) {
  const queryClient = useQueryClient();

  const isEditing = !!category;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCategory>({
    defaultValues: {
      name: category?.name ?? "",
      categoryType: category?.categoryType,
      monthlyBudget: category?.monthlyBudget ?? undefined,
    },
  });

  useEffect(() => {
    if (category) {
      reset({
        name: category.name,
        categoryType: category.categoryType,
        monthlyBudget: category.monthlyBudget,
      });
    } else {
      reset({
        name: "",
        categoryType: undefined,
        monthlyBudget: undefined,
      });
    }
  }, [category, reset]);

  const invalidateCategories = async () => {
    await queryClient.invalidateQueries({ queryKey: ["sectionHeaders"] });
    await queryClient.invalidateQueries({ queryKey: ["categoriesGrouped"] });
  };

  const mutation = useMutation({
    mutationFn: (data: CreateCategory) =>
      isEditing ? updateCategory(category!.id, data) : createCategory(data),

    onSuccess: async () => {
      await invalidateCategories();
      closeModal();
    },

    onError: handleApiError,
  });

  const onSubmit = (data: CreateCategory) => {
    mutation.mutate(data);
  };

  const isLoading = mutation.isPending;

  const buttonText = isEditing
    ? isLoading
      ? "Updating..."
      : "Update Category"
    : isLoading
      ? "Creating..."
      : "Create Category";

  return (
    <div className="fixed z-50 flex justify-center items-center inset-0">
      {/* Blur behind the modal */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" />

      <section
        role="dialog"
        aria-modal="true"
        className="
        z-80 bg-[#0D1014]
        w-full max-w-130
        text-white px-6 py-8 m-4 md:mx-10
        rounded-xl
        shadow-xl relative
      "
      >
        {/* Header */}
        <div className="flex justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl p-3 bg-primary/25">
              <FolderPlus
                size={20}
                className="
                text-primary
                "
              />
            </div>
            <div>
              <h3 className="font-semibold">
                {isEditing ? "Edit " : "New "} Category
              </h3>
              <span className="text-text-secondary">
                Create a budget category
              </span>
            </div>
          </div>
          <div className="absolute top-4 right-4" onClick={closeModal}>
            <X size={18} className="text-text-secondary cursor-pointer" />
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5 mt-8"
        >
          {/* Category Type */}
          <div className="flex flex-col gap-2">
            <label htmlFor="categoryType" className="font-medium text-sm">
              Category Type
            </label>

            <select
              {...register("categoryType", { required: true })}
              id="categoryType"
              className="bg-[#181B1F] py-2 px-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              {!isEditing && <option value="">Select category type</option>}
              {(Object.keys(SECTION_CONFIG) as CategoryType[]).map((type) => (
                <option key={type} value={type}>
                  {SECTION_CONFIG[type].title}
                </option>
              ))}
            </select>

            {errors.categoryType && (
              <p className="text-red-500 text-xs">Category Type is required</p>
            )}
          </div>

          {/* Category Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="categoryName" className="font-medium text-sm">
              Category Name
            </label>
            <input
              {...register("name", { required: true, maxLength: 20 })}
              type="text"
              id="categoryName"
              placeholder="e.g., Groceries, Rent, Entertainment"
              className="bg-[#181B1F] py-2 px-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary"
            />

            {errors.name && (
              <p className="text-red-500 text-xs">Category Name is required</p>
            )}
          </div>

          {/* Monthly Budget */}
          <div className="flex flex-col gap-2 ">
            <label htmlFor="monthlyBudget" className="font-medium text-sm">
              Monthly Budget
            </label>
            <div className="bg-[#181B1F] flex items-center py-2 px-4 rounded-2xl focus-within:ring-2 focus-within:border-primary focus-within:ring-primary">
              <span className="text-text-secondary text-sm">DOP</span>
              <input
                {...register("monthlyBudget", {
                  required: true,
                  valueAsNumber: true,
                  setValueAs: (value) =>
                    value === "" ? undefined : Number(value),
                })}
                type="number"
                step={0.01}
                id="monthlyBudget"
                placeholder="0.00"
                className="ml-2 w-full focus:outline-none"
              />
            </div>
            {errors.monthlyBudget && (
              <p className="text-red-500 text-xs">
                Monthly Budget type is required
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <button
              type="submit"
              disabled={mutation.isPending}
              className="
                flex items-center justify-center bg-primary
                text-black text-sm font-medium
                px-3 py-3 rounded-2xl gap-2 
                hover:bg-button-principal/90 transition-all 
                shadow-lg shadow-button-principal/25 mt-auto
                disabled:opacity-60 disabled:cursor-not-allowed
                duration-200 cursor-pointer
              "
            >
              {isLoading && (
                <>
                  <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                </>
              )}
              {buttonText}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
