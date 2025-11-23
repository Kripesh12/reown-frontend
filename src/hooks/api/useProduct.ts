import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  productService,
  type EditProductRequest,
} from "../../service/seller/productService";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { handleError } from "../useApiErrorHandler";
import type { Product } from "@/types";

export function useGetAllProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: productService.getAllProducts,
  });
}

export function useEditProduct() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: EditProductRequest }) =>
      productService.editProduct(id, data),
    onSuccess: () => {
      toast.success("Product updated successfully");
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["my-products"] });
      navigate("/seller-dashboard/products");
    },
    onError: handleError,
  });
}

export function useGetRecommendation(id: string) {
  return useQuery({
    queryKey: ["recommended-products"],
    queryFn: () => productService.getRecommendation(id),
  });
}

export function useGetMyProducts() {
  return useQuery({
    queryKey: ["my-products"],
    queryFn: productService.getMyProducts,
  });
}

export function useGetProductById(id: string | undefined) {
  return useQuery<Product>({
    queryKey: ["my-products", id],
    queryFn: () => productService.getProductById(id!),
  });
}

export function useListProduct() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: productService.createProduct,
    onSuccess: () => {
      toast.success("Product created successfully");
      queryClient.invalidateQueries({ queryKey: ["products"] });
      navigate("/seller-dashboard/products");
    },
    onError: handleError,
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: string }) => productService.deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-products"] });
      toast.success("Product deleted successfully");
    },
    onError: handleError,
  });
}
