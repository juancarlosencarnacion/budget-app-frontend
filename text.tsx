<div className="rounded-2xl bg-[#0D1014] border border-[#26292E] overflow-hidden md:h-131.5">
          <div className="flex gap-3 p-5 border-b border-[#26292E] bg-[#101317]">
            <div className="rounded-2xl p-3 my-auto bg-primary/25 flex justify-center items-center">
              <Plus
                size={18}
                className="
                text-primary
                "
              />
            </div>

            <div>
              <h3 className="font-medium">Add Expense</h3>
              <span className="text-sm text-text-secondary">
                Record a new transaction
              </span>
            </div>
          </div>

          
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5 p-5">
       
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

            <div className="flex flex-col gap-2">
              <label htmlFor="categoryId" className="font-medium text-sm">
                Category
              </label>

              <select
                {...register("categoryId", { required: true })}
                id="categoryId"
                className={`bg-[#181B1F] py-2 px-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary`}
              >
                <option value="" className="text-primary">
                  Select category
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
        </div>