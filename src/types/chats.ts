export interface ChatMessage {
  id: string;
  content: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;

  senderType: "user" | "seller";
  senderUser?: ChatUser | null;
  senderSeller?: ChatSeller | null;
}

export interface ChatUser {
  id: string;
  fullName: string;
  email: string;
  profileImage?: string | null;
  isVerified: boolean;
}

export interface ChatSeller {
  id: string;
  fullName: string;
  email: string;
  profileImage?: string | null;
  isVerified: boolean;
  rating: number;
}

export interface ChatRoom {
  id: string;
  user: ChatUser;
  seller: ChatSeller;
  latestMessage?: ChatMessage | null;
  updatedAt: string;
}

export interface ChatRoomResponse {
  data: ChatRoom[];
}

export interface SocketMessage {
  roomId: string;
  senderType: "user" | "seller";
  senderId: string;
  content: string;
}
