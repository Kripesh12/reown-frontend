import { axiosPublicInstance } from "@/api/axios-config";
import { searchProductEndpoint } from "@/api/search";

export const searchService = {
  async handleSearch(query: string) {
    const { data } = await axiosPublicInstance.get(searchProductEndpoint, {
      params: { q: query },
    });
    return data?.products;
  },
};
