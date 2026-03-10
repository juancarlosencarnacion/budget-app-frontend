import type {
  CreateExpense,
  ExpenseResponse,
  RecordsByDate,
  UpdateExpense,
} from "../types/expense.types";
import { api } from "./axios";

const url: string = "api/v1/expenses";

export const createExpense = async (
  data: CreateExpense,
): Promise<ExpenseResponse> => {
  const response = await api.post(url, data);

  return response.data;
};

export const getExpenses = async (): Promise<ExpenseResponse[]> => {
  const response = await api.get(url);

  return response.data;
};

export const getRecordsByDate = async (): Promise<RecordsByDate> => {
  const response = await api.get(url + "/recordsByDate");

  return response.data;
};

export const updateExpense = async (
  id: number,
  data: UpdateExpense,
): Promise<ExpenseResponse> => {
  const response = await api.patch(url + "/" + id, data);

  return response.data;
};

export const deleteExpense = async (id: number): Promise<void> => {
  const response = await api.delete(url + "/" + id);

  return response.data;
};
