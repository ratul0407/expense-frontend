import { baseApi } from "@/redux/baseApi";

export const expenseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addExpense: builder.mutation({
      query: (data) => ({
        url: "/expense",
        method: "POST",
        data,
      }),
    }),
    getExpense: builder.query({
      query: () => ({
        url: "/expense",
        method: "GET",
      }),
    }),
    editExpense: builder.mutation({
      query: (data) => ({
        url: "/expense",
        method: "PATCH",
        data,
      }),
    }),
  }),
});

export const {
  useAddExpenseMutation,
  useGetExpenseQuery,
  useEditExpenseMutation,
} = expenseApi;
