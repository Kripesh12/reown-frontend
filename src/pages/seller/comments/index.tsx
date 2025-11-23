import { useNavigate } from "react-router-dom";
import {
  Table,
  Group,
  Avatar,
  Card,
  Text,
  Box,
  Stack,
  Title,
  ActionIcon,
  useMantineTheme,
  Divider,
  Badge,
  Skeleton,
  Center,
  Transition,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { MdMessage } from "react-icons/md";
import { useGetAllCommentsForSeller } from "@/hooks/api";

const CommentsListPage = () => {
  const { data, isLoading } = useGetAllCommentsForSeller();
  const theme = useMantineTheme();
  const navigate = useNavigate();

  const isMobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);
  const accentColor = theme.colors.blue[6];

  const openCommentReplyPage = (commentId: string) => {
    navigate(`/seller-dashboard/comments/${commentId}`);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
      return `${diffInMinutes}m ago`;
    }
    if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    }
    if (diffInDays < 7) {
      return `${diffInDays}d ago`;
    }
    return date.toLocaleDateString();
  };

  if (isLoading) {
    return (
      <Card shadow="md" radius="lg" p="xl" withBorder bg={theme.colors.gray[0]}>
        <Stack gap="lg">
          <Skeleton height={40} radius="md" />
          <Skeleton height={70} radius="md" />
          <Skeleton height={20} width="70%" radius="md" />
        </Stack>
      </Card>
    );
  }

  return (
    <Stack>
      <Group justify="space-between" mb="lg">
        <Title order={2} c={accentColor}>
          Product Comments
        </Title>
        <Badge color="blue" size="lg" variant="filled">
          {data?.length || 0} Total
        </Badge>
      </Group>
      <Divider />

      <Card shadow="lg" p="lg" radius="xl" withBorder bg={theme.colors.gray[0]}>
        {/* Desktop Table */}
        {!isMobile && (
          <Transition
            mounted={!isMobile}
            transition="fade"
            duration={500}
            timingFunction="ease"
          >
            {(styles) => (
              <div style={styles}>
                <Table
                  highlightOnHover
                  verticalSpacing="md"
                  horizontalSpacing="lg"
                  striped
                  withColumnBorders
                >
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Customer</Table.Th>
                      <Table.Th>Product</Table.Th>
                      <Table.Th>Comment</Table.Th>
                      <Table.Th>Date</Table.Th>
                      <Table.Th align="right">Action</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {data?.map((comment) => (
                      <Table.Tr
                        key={comment.id}
                        style={{
                          cursor: "pointer",
                          transition: "background 0.1s",
                        }}
                        onClick={() => openCommentReplyPage(comment.id)}
                      >
                        <Table.Td>
                          <Group gap="xs">
                            <Avatar
                              src={comment.buyer?.profileImage}
                              radius="xl"
                              size="md"
                            />
                            <Box>
                              <Text fw={600}>
                                {comment.buyer?.fullName || "Unknown Buyer"}
                              </Text>
                              <Text size="sm" c="gray.6">
                                {comment.authorType}
                              </Text>
                            </Box>
                          </Group>
                        </Table.Td>
                        <Table.Td>
                          <Box>
                            <Text fw={500} lineClamp={1}>
                              {comment.product.title}
                            </Text>
                            <Text size="sm" c="green" fw={600}>
                              Rs{" "}
                              {parseFloat(
                                comment.product.price
                              ).toLocaleString()}
                            </Text>
                          </Box>
                        </Table.Td>
                        <Table.Td>
                          <Text c="gray.7" lineClamp={2}>
                            {comment.message}
                          </Text>
                          {comment.replies.length > 0 && (
                            <Badge
                              size="xs"
                              color="orange"
                              variant="light"
                              mt={4}
                            >
                              {comment.replies.length} repl
                              {comment.replies.length === 1 ? "y" : "ies"}
                            </Badge>
                          )}
                        </Table.Td>
                        <Table.Td>
                          <Text size="sm" c="gray.6">
                            {formatDate(comment.createdAt)}
                          </Text>
                        </Table.Td>
                        <Table.Td align="right">
                          <ActionIcon
                            size="lg"
                            color="blue"
                            variant="gradient"
                            gradient={{ from: "blue", to: "cyan", deg: 90 }}
                            radius="xl"
                            aria-label="View product"
                            onClick={(e) => {
                              e.stopPropagation();
                              openCommentReplyPage(comment.id);
                            }}
                          >
                            <MdMessage size={18} />
                          </ActionIcon>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </div>
            )}
          </Transition>
        )}

        {/* Mobile Cards */}
        {isMobile && (
          <Stack gap="md">
            {data?.map((comment) => (
              <Card
                key={comment.id}
                withBorder
                shadow="md"
                radius="xl"
                p="md"
                style={{
                  cursor: "pointer",
                  transition: "box-shadow 0.15s",
                }}
                onClick={() => openCommentReplyPage(comment.id)}
              >
                <Group justify="space-between" align="flex-start">
                  <Group gap="sm" align="flex-start">
                    <Avatar
                      src={comment.buyer?.profileImage}
                      radius="xl"
                      size="lg"
                    />
                    <Box style={{ flex: 1 }}>
                      <Text fw={700}>
                        {comment.buyer?.fullName || "Unknown Buyer"}
                      </Text>
                      <Text size="sm" c="gray.6" mb={4}>
                        {comment.authorType} • {formatDate(comment.createdAt)}
                      </Text>
                      <Text fw={600} size="sm" c="green">
                        {comment.product.title}
                      </Text>
                      <Text size="sm" c="gray.7" mt={4} lineClamp={2}>
                        {comment.message}
                      </Text>
                      {comment.replies.length > 0 && (
                        <Badge size="xs" color="orange" variant="light" mt={4}>
                          {comment.replies.length} repl
                          {comment.replies.length === 1 ? "y" : "ies"}
                        </Badge>
                      )}
                    </Box>
                  </Group>
                  <ActionIcon
                    size="lg"
                    color="blue"
                    variant="light"
                    radius="xl"
                    aria-label="View product"
                    onClick={(e) => {
                      e.stopPropagation();
                      openCommentReplyPage(comment.id);
                    }}
                  >
                    <MdMessage size={18} />
                  </ActionIcon>
                </Group>
                <Divider my="xs" />
                <Group justify="space-between">
                  <Text size="sm" c="gray.6">
                    Rs {parseFloat(comment.product.price).toLocaleString()}
                  </Text>
                  <Badge size="sm" color="blue" variant="light">
                    Comment
                  </Badge>
                </Group>
              </Card>
            ))}
          </Stack>
        )}

        {data?.length === 0 && (
          <Center py="xl">
            <Stack align="center">
              <MdMessage size={40} color={theme.colors.gray[5]} />
              <Text c="gray.5" fw={500}>
                No comments yet. Waiting for customer inquiries...
              </Text>
            </Stack>
          </Center>
        )}
      </Card>
    </Stack>
  );
};

export default CommentsListPage;
