import { sellerAuthService } from "@/service";
import { useAuthStore } from "@/store/useAuthStore";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

export function useSellerDetails() {
  const { setSeller } = useAuthStore();

  const { data, error, isError, ...query } = useQuery({
    queryKey: ["seller-details"],
    queryFn: sellerAuthService.getUserDetails,
  });

  useEffect(() => {
    if (data) {
      setSeller({
        fullName: data?.fullName,
        email: data?.email,
        id: data?.id,
        isVerified: data?.isVerified,
        rating: data?.rating,
      });
    }
  }, [data, setSeller]);

  return { data, error, isError, ...query };
}
