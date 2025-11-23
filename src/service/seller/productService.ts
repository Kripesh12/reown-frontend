import {
  axiosPrivateInstance,
  axiosPublicInstance,
} from "../../api/axios-config";
import {
  getMyProductEndpoint,
  productDeleteEndpoint,
  productEndpoint,
  productRecommendationEndpoint,
} from "../../api/product";
import type { ProductCondition } from "../../types/enums/product";

export interface CreateProductRequest {
  title: string;
  description: string;
  price: number;
  location: string;
  condition: ProductCondition;
  latitude: number;
  longitude: number;
  category: string[];
  status: string;
  images: File[];
}

export interface EditProductRequest {
  title: string;
  description: string;
  price: number;
  location: string;
  condition: ProductCondition;
  latitude: number;
  longitude: number;
  category: string[];
  status: string;
  images: (File | string)[];
  existingImages?: string[];
}

export const productService = {
  async createProduct(requestBody: CreateProductRequest) {
    const formData = new FormData();

    formData.append("title", requestBody.title);
    formData.append("description", requestBody.description);
    formData.append("price", String(requestBody.price));
    formData.append("location", String(requestBody.location));
    formData.append("condition", requestBody.condition);
    formData.append("latitude", String(requestBody.latitude));
    formData.append("longitude", String(requestBody.longitude));
    formData.append("status", requestBody.status);
    formData.append("category", JSON.stringify(requestBody.category));

    requestBody.images.forEach((image) => {
      formData.append("images", image);
    });

    const { data } = await axiosPrivateInstance.post(
      productEndpoint,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return data;
  },

  async editProduct(id: string, requestBody: EditProductRequest) {
    const formData = new FormData();

    // Append basic fields
    formData.append("title", requestBody.title);
    formData.append("description", requestBody.description);
    formData.append("price", String(requestBody.price));
    formData.append("location", String(requestBody.location));
    formData.append("condition", requestBody.condition);
    formData.append("latitude", String(requestBody.latitude));
    formData.append("longitude", String(requestBody.longitude));
    formData.append("status", requestBody.status);
    formData.append("category", JSON.stringify(requestBody.category));

    // Handle images - only append new File objects, not existing image URLs
    requestBody.images.forEach((image) => {
      if (image instanceof File) {
        formData.append("images", image);
      }
    });

    // Append image management fields if they exist
    if (requestBody.existingImages && requestBody.existingImages.length > 0) {
      formData.append("keepExistingImages", "true");
      formData.append(
        "existingImages",
        JSON.stringify(requestBody.existingImages)
      );
    }

    const { data } = await axiosPrivateInstance.patch(
      `${productEndpoint}/${id}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return data;
  },

  async getAllProducts() {
    const { data } = await axiosPublicInstance.get(productEndpoint);
    return data?.data;
  },

  async getRecommendation(id: string) {
    const { data } = await axiosPrivateInstance.get(
      productRecommendationEndpoint.replace("id", id)
    );
    return data?.products;
  },

  async getMyProducts() {
    const { data } = await axiosPrivateInstance.get(getMyProductEndpoint);
    return data?.data;
  },

  async getProductById(id: string) {
    const { data } = await axiosPublicInstance.get(`${productEndpoint}/${id}`);
    return data?.data;
  },

  async deleteProduct(id: string) {
    const { data } = await axiosPrivateInstance.delete(
      productDeleteEndpoint.replace("{id}", id)
    );
    return data;
  },

  // async editProduct(id: string) {},
};
