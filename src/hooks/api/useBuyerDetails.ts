import { buyerAuthService } from "@/service/buyer";
import { useBuyerAuthStore } from "@/store/useBuyerAuthStore";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

export function useBuyerDetails() {
  const { isBuyerAuth, setBuyer, resetBuyerAuth } = useBuyerAuthStore();

  const { data, error, isError, ...query } = useQuery({
    queryKey: ["buyer-details"],
    queryFn: buyerAuthService.getBuyerDetails,
    enabled: isBuyerAuth,
  });

  useEffect(() => {
    if (data?.user) {
      setBuyer({
        id: data.user.id,
        fullName: data.user.fullName,
        email: data.user.email,
        profileImage: data.user.profileImage,
        isVerified: data.user.isVerified,
      });
    }
  }, [data, setBuyer]);

  useEffect(() => {
    if (isError) {
      resetBuyerAuth();
    }
  }, [isError, error, resetBuyerAuth]);

  return { data, error, isError, ...query };
}
