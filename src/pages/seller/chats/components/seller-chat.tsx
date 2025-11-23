import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Container,
  Stack,
  Paper,
  Text,
  ScrollArea,
  Group,
  Loader,
  Center,
  Avatar,
  Box,
  ActionIcon,
  TextInput,
  Transition,
} from "@mantine/core";

import { MdSend } from "react-icons/md";
import { useGetChatMessages } from "@/hooks/api";
import { useChatSocket } from "@/hooks/useChatSocket";
import { useAuthStore } from "@/store/useAuthStore";
import type { ChatMessage, SocketMessage } from "@/types/chats";

export default function SellerChatPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const { seller } = useAuthStore();

  const viewportRef = useRef<HTMLDivElement>(null);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // API messages
  const { data: fetchedMessages = [], isLoading } = useGetChatMessages(roomId);

  // Socket messages (real-time)
  const { messages: liveMessages, sendMessage } = useChatSocket(roomId);

  // Merge API + socket messages
  useEffect(() => {
    setMessages([...fetchedMessages, ...liveMessages]);
  }, [fetchedMessages, liveMessages]);

  // Auto-scroll
  useEffect(() => {
    viewportRef.current?.scrollTo({
      top: viewportRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const onSend = () => {
    if (!message.trim() || !seller) return;

    const payload: SocketMessage = {
      roomId: roomId!,
      senderType: "seller",
      senderId: seller.id,
      content: message.trim(),
    };

    sendMessage(payload);
    setMessage("");
  };

  if (isLoading) {
    return (
      <Center h="80vh">
        <Loader color="blue" />
      </Center>
    );
  }

  return (
    <Container size="md">
      {/* Header */}
      <Paper
        withBorder
        shadow="xs"
        radius="xl"
        p="lg"
        mb="lg"
        style={{
          background: "linear-gradient(99deg, #e4fde3 60%, #ffffff 100%)",
        }}
      >
        <Group justify="space-between">
          <Text fw={700} size="xl" c={"gray"}>
            Seller Chat Room
          </Text>
          <Text size="sm" c="dimmed">
            ID: {roomId}
          </Text>
        </Group>
      </Paper>

      {/* Chat Messages */}
      <Paper
        radius="xl"
        withBorder
        shadow="md"
        p={0}
        mb="md"
        style={{ position: "relative", minHeight: 620, background: "#f5f8fb" }}
      >
        <ScrollArea h={620} type="auto" viewportRef={viewportRef} px="md">
          <Stack gap="xs" pt="md" pb="lg">
            {messages.length === 0 ? (
              <Center h={300}>
                <Text c="gray.5" size="md">
                  No messages yet. Start the conversation 👋
                </Text>
              </Center>
            ) : (
              messages.map((m) => {
                const isBuyer = m.senderUser !== null;
                const sender = isBuyer ? m.senderUser : m.senderSeller;

                const timeStr = new Date(m.createdAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                });

                return (
                  <Transition
                    key={m.id}
                    mounted
                    transition="pop"
                    duration={220}
                  >
                    {(styles) => (
                      <Group
                        style={{
                          justifyContent: isBuyer ? "flex-start" : "flex-end",
                          alignItems: "flex-end",
                          width: "100%",
                          ...styles,
                        }}
                        wrap="nowrap"
                        gap={8}
                      >
                        {isBuyer && (
                          <Avatar
                            radius="xl"
                            size="md"
                            src={sender?.profileImage}
                          >
                            {sender?.fullName[0]}
                          </Avatar>
                        )}

                        <Box
                          style={{
                            background: isBuyer
                              ? "#e3f2fd"
                              : "linear-gradient(135deg, #1976d2 76%, #42a5f5 100%)",
                            color: isBuyer ? "#2d3a4d" : "white",
                            padding: "12px 16px",
                            borderRadius: isBuyer
                              ? "18px 18px 18px 0"
                              : "18px 18px 0 18px",
                            maxWidth: "72%",
                            minWidth: "44px",
                            boxShadow: isBuyer
                              ? "0 2px 8px rgba(80,120,255,0.05)"
                              : "0 2px 10px rgba(25,118,210,0.08)",
                            wordBreak: "break-word",
                            fontWeight: 500,
                            fontSize: "1rem",
                          }}
                        >
                          <Text mb={4}>{m.content}</Text>
                          <Group mt={2} gap={6} align="center">
                            <Text size="xs" c="gray.5">
                              {sender?.fullName}
                            </Text>
                            <Text size="xs" c="gray.5">
                              {timeStr}
                            </Text>
                          </Group>
                        </Box>

                        {!isBuyer && (
                          <Avatar
                            radius="xl"
                            size="md"
                            src={sender?.profileImage}
                          >
                            {sender?.fullName[0]}
                          </Avatar>
                        )}
                      </Group>
                    )}
                  </Transition>
                );
              })
            )}
          </Stack>
        </ScrollArea>
      </Paper>

      {/* Input */}
      <Paper
        radius="xl"
        shadow="xs"
        p="md"
        withBorder
        style={{ background: "#e3f2fd", position: "sticky", bottom: 0 }}
      >
        <Group>
          <TextInput
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            radius="xl"
            size="lg"
            flex={1}
          />

          <ActionIcon
            radius="xl"
            bg={"blue.3"}
            size={48}
            aria-label="Send"
            onClick={onSend}
            disabled={!message.trim()}
          >
            <MdSend size={19} color="green" />
          </ActionIcon>
        </Group>
      </Paper>
    </Container>
  );
}
