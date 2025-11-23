import { chatService } from "@/service/chat/chatService";
import { useMutation, useQuery } from "@tanstack/react-query";
import { handleError } from "../useApiErrorHandler";

export function useStartChat() {
  return useMutation({
    mutationFn: chatService.handleCreateChat,
    onSuccess: (data) => {
      console.log(data);
    },
    onError: handleError,
  });
}

export function useGetChatMessages(roomId?: string) {
  return useQuery({
    queryKey: ["chatMessages", roomId],
    queryFn: () => {
      if (!roomId) return [];
      return chatService.loadChat(roomId);
    },
    enabled: !!roomId,
  });
}

export function useGetSellerChat() {
  return useQuery({
    queryKey: ["seller-chat"],
    queryFn: chatService.getSellerChat,
  });
}
