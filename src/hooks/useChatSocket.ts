import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { socketURL } from "@/api/axios-config";
import type { ChatMessage, SocketMessage } from "@/types/chats";

export function useChatSocket(roomId?: string) {
  const socketRef = useRef<Socket | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    if (!roomId) return;

    // create socket
    socketRef.current = io(socketURL);

    // join room
    socketRef.current.emit("join_room", roomId);

    // receive messages
    socketRef.current.on("receive_message", (msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [roomId]);

  const sendMessage = (msg: SocketMessage) => {
    socketRef.current?.emit("send_message", msg);
  };

  return { messages, sendMessage };
}
