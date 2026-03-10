import { api } from "./axios";

import type { CreateCategory, CategoryResponse, SectionHeaderResponse, CategoriesGrouped } from "../types/category.types";

const url: string = "api/v1/categories"

export const createCategory = async (data: CreateCategory): Promise<CategoryResponse> => {
  const response = await api.post(url, data);

  return response.data;
};

export const getCategories = async (): Promise<CategoryResponse[]> => {
  const response = await api.get(url);

  return response.data
}

export const getSectionHeaders = async (): Promise<SectionHeaderResponse[]> => {
  const response = await api.get(url + "/sectionHeaders");

  return response.data
}

export const getCategoriesGrouped = async (): Promise<CategoriesGrouped> => {
  const response = await api.get(url + "/grouped");

  return response.data
}

export const deleteCategory = async (id: number) => {
  await api.delete(`${url}/${id}`)
}

export const updateCategory = async (
  id: number,
  data: CreateCategory
): Promise<CategoryResponse> => {
  const response = await api.patch(`${url}/${id}`, data);

  return response.data;
};