import { useQuery } from "@tanstack/react-query";
import { categoryService } from "../../service/seller/categoryService";

export function useGetAllCategory() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: categoryService.getAllCategories,
  });
}

export function useGetProductsByCategory(id: string | undefined) {
  return useQuery({
    queryKey: ["categories", id],
    queryFn: () => categoryService.getAllProductsByCategory(id!),
  });
}
