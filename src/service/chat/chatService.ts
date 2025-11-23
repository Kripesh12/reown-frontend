import {
  axiosBuyerPrivateInstance,
  axiosPrivateInstance,
  axiosPublicInstance,
} from "@/api/axios-config";
import { getAllChat, getSellerChat, startChat } from "@/api/chats";
import type { ChatRoomResponse } from "@/types/chats";

export const chatService = {
  async handleCreateChat(requestBody: { userId: string; sellerId: string }) {
    const { data } = await axiosBuyerPrivateInstance.post(
      startChat,
      requestBody
    );
    return data;
  },

  async loadChat(roomId: string) {
    const { data } = await axiosPublicInstance.get(
      getAllChat.replace("{id}", roomId)
    );
    return data;
  },

  async getSellerChat() {
    const { data } = await axiosPrivateInstance.get<ChatRoomResponse>(
      getSellerChat
    );
    return data?.data;
  },
};
