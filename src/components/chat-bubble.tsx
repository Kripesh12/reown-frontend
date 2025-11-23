import type { ChatMessage, ChatUser } from "@/types/chats";
import { Avatar, Group, Paper } from "@mantine/core";

interface Props {
  msg: ChatMessage;
  buyer: ChatUser;
}

export default function ChatBubble({ msg, buyer }: Props) {
  const isBuyer = msg.senderType === "user";

  const sender = isBuyer ? msg.senderUser : msg.senderSeller;

  return (
    <Group justify={isBuyer ? "flex-start" : "flex-end"}>
      <Paper px={15} py={8} radius={"lg"} bg={"blue.7"} c={"white"}>
        {msg.content}
      </Paper>
      {!isBuyer && (
        <Avatar src={sender?.profileImage}>{sender?.fullName[0]}</Avatar>
      )}

      {isBuyer && <Avatar src={buyer.profileImage}>{buyer.fullName[0]}</Avatar>}
    </Group>
  );
}
