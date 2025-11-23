import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Card,
  Stack,
  Text,
  Textarea,
  Button,
  Loader,
  Group,
  Avatar,
  Paper,
  Title,
  ActionIcon,
  Divider,
  Badge,
  Box,
  ThemeIcon,
  rem,
} from "@mantine/core";
import { FaArrowLeft, FaUser, FaShoppingBag, FaComment } from "react-icons/fa";
import { toast } from "sonner";
import { useGetCommentsById, useReplyToComment } from "@/hooks/api";

export default function CommentReplyPage() {
  const { commentId } = useParams<{ commentId: string }>();
  const navigate = useNavigate();
  const [reply, setReply] = useState("");

  const { data: comment, isLoading } = useGetCommentsById(commentId!);
  const { mutate: replyToComment, isPending } = useReplyToComment();

  console.log(comment);

  const handleSubmit = () => {
    if (!reply.trim()) {
      toast.error("Please write a reply before sending");
      return;
    }

    replyToComment(
      { id: commentId!, requestBody: { message: reply } },
      {
        onSuccess: () => {
          toast.success("Reply sent successfully!");
          navigate(-1);
        },
      }
    );
  };

  if (isLoading) {
    return (
      <Container size="md" py="xl">
        <Stack align="center" justify="center" h={200}>
          <Loader size="lg" />
          <Text c="dimmed">Loading comment...</Text>
        </Stack>
      </Container>
    );
  }

  return (
    <Container size="md" py="xl">
      <Stack gap="xl">
        {/* Header */}
        <Group>
          <ActionIcon
            size="lg"
            variant="light"
            color="gray"
            onClick={() => navigate(-1)}
            radius="xl"
          >
            <FaArrowLeft size={16} />
          </ActionIcon>
          <div>
            <Title order={2} size="h3">
              Reply to Comment
            </Title>
            <Text c="dimmed" size="sm">
              Respond to customer inquiry
            </Text>
          </div>
        </Group>

        {/* Original Comment Card */}
        <Card withBorder radius="lg" shadow="sm" p="xl">
          <Stack gap="lg">
            <Group gap="xs">
              <ThemeIcon variant="light" color="blue" size="md" radius="xl">
                <FaComment size={16} />
              </ThemeIcon>
              <Text fw={600} size="lg">
                Customer Comment
              </Text>
            </Group>

            <Divider />

            {/* Customer Info */}
            <Group gap="md">
              <Avatar src={comment?.buyer?.profileImage} size="lg" radius="xl">
                <FaUser size={20} />
              </Avatar>
              <Box>
                <Text fw={600} size="md">
                  {comment?.buyer?.fullName}
                </Text>
                <Text size="sm" c="dimmed">
                  Customer
                </Text>
              </Box>
              <Badge color="blue" variant="light" ml="auto">
                {new Date(comment?.createdAt).toLocaleDateString()}
              </Badge>
            </Group>

            {/* Comment Content */}
            <Paper withBorder p="md" bg="gray.0" radius="md">
              <Text style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
                {comment?.message}
              </Text>
            </Paper>

            {/* Product Info */}
            <Group gap="xs" mt="sm">
              <ThemeIcon variant="subtle" color="teal" size="sm" radius="xl">
                <FaShoppingBag size={12} />
              </ThemeIcon>
              <Text size="sm" fw={500}>
                Product:
              </Text>
              <Text size="sm" c="teal" fw={600}>
                {comment?.product?.title}
              </Text>
            </Group>
          </Stack>
        </Card>

        {/* Reply Form */}
        <Card withBorder radius="lg" shadow="sm" p="xl">
          <Stack gap="md">
            <Text fw={600} size="lg">
              Write Your Response
            </Text>

            <Textarea
              placeholder="Type your reply to the customer here. Be helpful and professional..."
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              autosize
              minRows={5}
              radius="md"
              styles={{
                input: {
                  fontSize: rem(14),
                  lineHeight: 1.6,
                },
              }}
            />

            <Group justify="space-between" mt="md">
              <Text size="sm" c="dimmed">
                {reply.length}/500 characters
              </Text>
              <Group>
                <Button
                  variant="light"
                  color="gray"
                  onClick={() => navigate(-1)}
                  disabled={isPending}
                  radius="md"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmit}
                  loading={isPending}
                  disabled={!reply.trim()}
                  radius="md"
                  variant="gradient"
                  gradient={{ from: "teal", to: "blue", deg: 90 }}
                  size="md"
                >
                  Send Reply
                </Button>
              </Group>
            </Group>
          </Stack>
        </Card>

        {/* Existing Replies */}
        {comment?.replies && comment.replies.length > 0 && (
          <Card withBorder radius="lg" shadow="sm" p="xl">
            <Stack gap="md">
              <Text fw={600} size="lg">
                Previous Replies ({comment.replies.length})
              </Text>
              <Divider />
              <Stack gap="md">
                {comment.replies.map((reply) => (
                  <Paper
                    key={reply.id}
                    withBorder
                    p="md"
                    radius="md"
                    bg={reply.authorType === "seller" ? "green.0" : "gray.0"}
                  >
                    <Group align="flex-start" gap="md">
                      <Avatar
                        size="sm"
                        radius="xl"
                        src={reply.seller?.profileImage}
                      >
                        <FaUser size={14} />
                      </Avatar>
                      <Box style={{ flex: 1 }}>
                        <Group justify="space-between" mb={6}>
                          <Text fw={600} size="sm">
                            {reply.seller?.fullName || "Seller"}
                          </Text>
                          <Badge size="xs" color="green" variant="light">
                            {new Date(reply.createdAt).toLocaleDateString()}
                          </Badge>
                        </Group>
                        <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                          {reply.message}
                        </Text>
                      </Box>
                    </Group>
                  </Paper>
                ))}
              </Stack>
            </Stack>
          </Card>
        )}
      </Stack>
    </Container>
  );
}
