import { useState } from "react";
import {
  Stack,
  Group,
  Text,
  Avatar,
  Badge,
  Card,
  Textarea,
  Button,
  Divider,
  Title,
  ThemeIcon,
  Loader,
  Alert,
  Paper,
  ActionIcon,
  Box,
} from "@mantine/core";
import {
  FaRegCommentDots,
  FaExclamationTriangle,
  FaReply,
} from "react-icons/fa";
import { useCreateComment, useGetAllComments } from "@/hooks/api";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useBuyerAuthStore } from "@/store/useBuyerAuthStore";
import { useLoginModalStore } from "@/store/useModalStore";

interface CommentSectionProps {
  productId: string;
}

// API Response Type matching your data structure
interface ApiComment {
  id: string;
  createdAt: string;
  updatedAt: string;
  message: string;
  authorType: "buyer" | "seller";
  buyer: {
    id: string;
    fullName: string;
    profileImage: string | null;
  } | null;
  seller: {
    id: string;
    fullName: string;
    profileImage: string | null;
  } | null;
  replies: ApiComment[];
  product?: {
    id: string;
    title: string;
  };
}

export function CommentSection({ productId }: CommentSectionProps) {
  const [comment, setComment] = useState("");
  const navigate = useNavigate();
  const { mutate, isPending: isCreating } = useCreateComment();
  const { buyer } = useBuyerAuthStore();
  const { openLoginModal } = useLoginModalStore();
  const {
    data: apiComments = [],
    isLoading,
    isError,
    error,
  } = useGetAllComments(productId);

  console.log("Product Id: ", productId);
  console.log("Comments Data: ", apiComments);

  const handleSubmitComment = () => {
    if (!buyer) {
      toast.error("Please login to use this feature");
      navigate("/");
      openLoginModal();
      return;
    }
    if (!comment.trim()) return;
    mutate(
      { requestBody: { message: comment }, id: productId },
      {
        onSuccess: () => {
          setComment("");
          toast.success("Comment created!");
        },
        onError: () => {
          toast.error("Failed to create comment");
        },
      }
    );
  };

  const handleReplyToComment = (commentId: string) => {
    navigate(`/reply/${commentId}`);
  };

  const formatTimestamp = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
      return `${diffInMinutes} minute${diffInMinutes !== 1 ? "s" : ""} ago`;
    }
    if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours !== 1 ? "s" : ""} ago`;
    }
    if (diffInDays < 7) {
      return `${diffInDays} day${diffInDays !== 1 ? "s" : ""} ago`;
    }
    return date.toLocaleDateString();
  };

  if (isLoading) {
    return (
      <Card withBorder radius="lg" p="lg" shadow="sm">
        <Stack gap="lg" align="center">
          <Loader size="lg" />
          <Text>Loading comments...</Text>
        </Stack>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card withBorder radius="lg" p="lg" shadow="sm">
        <Alert
          icon={<FaExclamationTriangle />}
          title="Error loading comments"
          color="red"
          variant="light"
        >
          {error?.message || "Failed to load comments. Please try again."}
        </Alert>
      </Card>
    );
  }

  // Calculate total comments including replies for the count
  const totalComments = apiComments.reduce(
    (total: number, comment: ApiComment) => {
      return total + 1 + (comment.replies?.length || 0);
    },
    0
  );

  return (
    <Card withBorder radius="lg" p="lg" shadow="sm">
      <Stack gap="lg">
        <Group gap="xs">
          <ThemeIcon variant="light" color="violet" size="md" radius="xl">
            <FaRegCommentDots size={18} />
          </ThemeIcon>
          <Title order={2} size="h4">
            Comments & Questions ({totalComments})
          </Title>
        </Group>

        {/* Existing comments with replies */}
        <Stack gap="md">
          {apiComments.length === 0 ? (
            <Card withBorder radius="lg" p="lg" bg="gray.0">
              <Text ta="center" c="dimmed">
                No comments yet. Be the first to comment!
              </Text>
            </Card>
          ) : (
            apiComments.map((comment: ApiComment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                onReply={handleReplyToComment}
                formatTimestamp={formatTimestamp}
              />
            ))
          )}
        </Stack>

        <Divider />

        {/* Add new comment */}
        <Stack gap="md">
          <Text fw={600}>Add a Comment</Text>
          <Textarea
            placeholder="Ask a question or share your thoughts about this product..."
            value={comment}
            onChange={(event) => setComment(event.currentTarget.value)}
            autosize
            minRows={3}
            radius="lg"
            disabled={isCreating}
          />
          <Group justify="flex-end">
            <Button
              radius="xl"
              variant="gradient"
              gradient={{ from: "teal", to: "green", deg: 135 }}
              onClick={handleSubmitComment}
              disabled={!comment.trim() || isCreating}
              loading={isCreating}
            >
              Post Comment
            </Button>
          </Group>
        </Stack>
      </Stack>
    </Card>
  );
}

interface CommentItemProps {
  comment: ApiComment;
  onReply: (commentId: string) => void;
  formatTimestamp: (dateString: string) => string;
}

function CommentItem({ comment, onReply, formatTimestamp }: CommentItemProps) {
  const user = comment.buyer || comment.seller;
  const isSeller = comment.authorType === "seller";

  return (
    <Card withBorder radius="lg" p="md" bg="gray.0">
      <Stack gap="md">
        {/* Main Comment */}
        <Group align="flex-start" gap="md">
          <Avatar
            radius="xl"
            size="md"
            src={user?.profileImage || undefined}
            alt={user?.fullName}
          />
          <Box style={{ flex: 1 }}>
            <Group justify="space-between" mb={4}>
              <Group gap="xs">
                <Text fw={600}>{user?.fullName || "Unknown User"}</Text>
                <Badge
                  size="xs"
                  color={isSeller ? "green" : "blue"}
                  variant="light"
                >
                  {isSeller ? "Seller" : "Customer"}
                </Badge>
              </Group>
              <Group gap="xs">
                <Badge variant="light" color="gray" size="xs" radius="xl">
                  {formatTimestamp(comment.createdAt)}
                </Badge>
                <ActionIcon
                  size="sm"
                  variant="subtle"
                  color="blue"
                  onClick={() => onReply(comment.id)}
                  title="Reply to comment"
                >
                  <FaReply size={12} />
                </ActionIcon>
              </Group>
            </Group>
            <Text size="sm" lh={1.5} style={{ whiteSpace: "pre-wrap" }}>
              {comment.message}
            </Text>
          </Box>
        </Group>

        {/* Replies */}
        {comment.replies && comment.replies.length > 0 && (
          <Stack gap="sm" pl={44}>
            <Divider />
            <Text size="sm" fw={600} c="dimmed">
              Replies ({comment.replies.length})
            </Text>
            {comment.replies.map((reply) => (
              <ReplyItem
                key={reply.id}
                reply={reply}
                formatTimestamp={formatTimestamp}
              />
            ))}
          </Stack>
        )}
      </Stack>
    </Card>
  );
}

interface ReplyItemProps {
  reply: ApiComment;
  formatTimestamp: (dateString: string) => string;
}

function ReplyItem({ reply, formatTimestamp }: ReplyItemProps) {
  const user = reply.buyer || reply.seller;
  const isSeller = reply.authorType === "seller";

  return (
    <Paper withBorder p="sm" radius="md" bg={isSeller ? "green.0" : "blue.0"}>
      <Group align="flex-start" gap="sm">
        <Avatar
          radius="xl"
          size="sm"
          src={user?.profileImage || undefined}
          alt={user?.fullName}
        />
        <Box style={{ flex: 1 }}>
          <Group justify="space-between" mb={4}>
            <Group gap="xs">
              <Text fw={600} size="sm">
                {user?.fullName || "Unknown User"}
              </Text>
              <Badge
                size="xs"
                color={isSeller ? "green" : "blue"}
                variant="light"
              >
                {isSeller ? "Seller" : "Customer"}
              </Badge>
            </Group>
            <Badge variant="light" color="gray" size="xs" radius="xl">
              {formatTimestamp(reply.createdAt)}
            </Badge>
          </Group>
          <Text size="sm" lh={1.4} style={{ whiteSpace: "pre-wrap" }}>
            {reply.message}
          </Text>
        </Box>
      </Group>
    </Paper>
  );
}
