import { axiosPublicInstance } from "../../api/axios-config";
import { categoriesEndpoint } from "../../api/category";

export const categoryService = {
  async getAllCategories() {
    const { data } = await axiosPublicInstance.get(categoriesEndpoint);
    return data;
  },

  async getAllProductsByCategory(id: string) {
    const { data } = await axiosPublicInstance.get(
      `${categoriesEndpoint}/${id}`
    );
    return data;
  },
};
