import { searchService } from "@/service/search-service";
import { useQuery } from "@tanstack/react-query";

export function useSearchProducts(query: string) {
  return useQuery({
    queryKey: ["searchProducts", query],
    queryFn: () => searchService.handleSearch(query),
    enabled: !!query,
  });
}
