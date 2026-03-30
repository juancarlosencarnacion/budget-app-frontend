import { Calendar, FolderPlus, X } from "lucide-react";
import { useForm } from "react-hook-form";
import type { CreateExpense, ExpenseResponse } from "../../types/expense.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createExpense, updateExpense } from "../../api/expense.api";
import { useEffect } from "react";
import { handleApiError } from "../../util/utilities";
import { getCategories } from "../../api/categories.api";

interface ModalProps {
  expense?: ExpenseResponse | null;
  closeModal: () => void;
}

export default function ExpenseModal({ expense, closeModal }: ModalProps) {
  const isEditing = !!expense;

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: CreateExpense) =>
      isEditing ? updateExpense(expense!.id, data) : createExpense(data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["recordsByDate"] });
      closeModal();
    },

    onError: handleApiError,
  });

  const onSubmit = (data: CreateExpense) => {
    mutation.mutate(data);
  };

  const isLoading = mutation.isPending;

  const buttonText = isEditing
    ? isLoading
      ? "Updating..."
      : "Update Expense"
    : isLoading
      ? "Creating..."
      : "Create Expense";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateExpense>({
    defaultValues: {
      description: expense?.description ?? "",
      amount: expense?.amount ?? undefined,
      date: expense?.date ?? undefined,
      categoryId: expense?.category.id ?? undefined,
    },
  });

  useEffect(() => {
    if (expense) {
      reset({
        description: expense.description,
        amount: expense.amount,
        date: expense.date,
        categoryId: expense.category.id,
      });
    } else {
      reset({
        description: "",
        amount: undefined,
        date: undefined,
        categoryId: undefined,
      });
    }
  }, [expense, reset]);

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
                {isEditing ? "Edit " : "New "} Expense
              </h3>
              <span className="text-text-secondary">
                Record a new transaction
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
          {/* Category */}
          <div className="flex flex-col gap-2 cursor-pointer">
            <label htmlFor="categoryId" className="font-medium text-sm">
              Category
            </label>

            <select
              {...register("categoryId", { required: true })}
              id="categoryId"
              className={`bg-[#181B1F] py-2 px-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary`}
            >
              <option value="" className="text-primary">
                Select expense
              </option>
              {categories?.map((element) => (
                <option key={element.id} value={element.id}>
                  {element.name}
                </option>
              ))}
            </select>

            {errors.categoryId && (
              <p className="text-red-500 text-xs">Category is required</p>
            )}
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <label htmlFor="description" className="font-medium text-sm">
              Description
            </label>
            <input
              {...register("description", { required: true, maxLength: 20 })}
              type="text"
              id="description"
              placeholder="What did you spend on?"
              className="bg-[#181B1F] py-2 px-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary"
            />

            {errors.description && (
              <p className="text-red-500 text-xs">Description is required</p>
            )}
          </div>

          {/* Date */}
          <div className="flex flex-col gap-2">
            <label htmlFor="date" className="font-medium text-sm">
              Date
            </label>

            <div className="bg-[#181B1F] flex items-center py-2 px-4 rounded-2xl focus-within:ring-2 focus-within:border-primary focus-within:ring-primary">
              <Calendar size={16} className="text-text-secondary" />
              <input
                {...register("date", { required: true, maxLength: 20 })}
                type="date"
                id="date"
                className="ml-2 w-full focus:outline-none"
              />
            </div>

            {errors.date && (
              <p className="text-red-500 text-xs">Date is required</p>
            )}
          </div>
          {/* Amount */}
          <div className="flex flex-col gap-2 ">
            <label htmlFor="amount" className="font-medium text-sm">
              Amount
            </label>
            <div className="bg-[#181B1F] flex items-center py-2 px-4 rounded-2xl focus-within:ring-2 focus-within:border-primary focus-within:ring-primary">
              <span className="text-text-secondary text-sm">DOP</span>
              <input
                {...register("amount", {
                  required: true,
                  valueAsNumber: true,
                  setValueAs: (value) =>
                    value === "" ? undefined : Number(value),
                })}
                type="number"
                step={0.01}
                id="amount"
                placeholder="0.00"
                className="ml-2 w-full focus:outline-none"
              />
            </div>
            {errors.amount && (
              <p className="text-red-500 text-xs">Amount is required</p>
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
