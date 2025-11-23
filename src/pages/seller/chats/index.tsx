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
import { MdChat } from "react-icons/md";
import { useGetSellerChat } from "@/hooks/api";

const SellerChatList = () => {
  const { data, isLoading } = useGetSellerChat();
  const theme = useMantineTheme();
  const navigate = useNavigate();

  const isMobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);
  const accentColor = theme.colors.green[6];

  const openChat = (roomId: string) => {
    navigate(`/seller-dashboard/chats/${roomId}`);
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
          Seller Chats
        </Title>
        <Badge color="green" size="lg" variant="filled">
          {data?.length || 0} Active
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
                      <Table.Th>User</Table.Th>
                      <Table.Th>Latest Message</Table.Th>
                      <Table.Th>Last Updated</Table.Th>
                      <Table.Th align="right">Action</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {data?.map((chat) => (
                      <Table.Tr
                        key={chat.id}
                        style={{
                          cursor: "pointer",
                          transition: "background 0.1s",
                        }}
                      >
                        <Table.Td>
                          <Group gap="xs">
                            <Avatar
                              src={chat.user?.profileImage}
                              radius="xl"
                              size="md"
                            />
                            <Box>
                              <Text fw={600}>{chat.user?.fullName}</Text>
                            </Box>
                          </Group>
                        </Table.Td>
                        <Table.Td>
                          <Text c="gray.7" lineClamp={2}>
                            {chat.latestMessage?.content || "No messages yet"}
                          </Text>
                        </Table.Td>
                        <Table.Td>
                          <Text size="sm" c="gray.6">
                            {new Date(chat.updatedAt).toLocaleString()}
                          </Text>
                        </Table.Td>
                        <Table.Td align="right">
                          <ActionIcon
                            size="lg"
                            color="green"
                            variant="gradient"
                            gradient={{ from: "green", to: "lime", deg: 90 }}
                            radius="xl"
                            aria-label="Open chat"
                            onClick={() => openChat(chat.id)}
                          >
                            <MdChat size={18} />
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
            {data?.map((chat) => (
              <Card
                key={chat.id}
                withBorder
                shadow="md"
                radius="xl"
                p="md"
                style={{
                  cursor: "pointer",
                  transition: "box-shadow 0.15s",
                }}
                onClick={() => openChat(chat.id)}
              >
                <Group justify="space-between">
                  <Group gap="sm">
                    <Avatar
                      src={chat.user?.profileImage}
                      radius="xl"
                      size="lg"
                    />
                    <Box>
                      <Text fw={700}>{chat.user?.fullName}</Text>
                      <Text size="sm" c="gray.7" mt={2} lineClamp={2}>
                        {chat.latestMessage?.content || "No messages yet"}
                      </Text>
                    </Box>
                  </Group>
                  <ActionIcon
                    size="lg"
                    color="green"
                    variant="light"
                    radius="xl"
                    aria-label="Open chat"
                  >
                    <MdChat size={18} />
                  </ActionIcon>
                </Group>
                <Divider my="xs" />
                <Text size="xs" c="gray.5">
                  {new Date(chat.updatedAt).toLocaleString()}
                </Text>
              </Card>
            ))}
          </Stack>
        )}

        {data?.length === 0 && (
          <Center py="xl">
            <Stack align="center">
              <MdChat size={40} color={theme.colors.gray[5]} />
              <Text c="gray.5" fw={500}>
                No chats yet. Waiting for customers...
              </Text>
            </Stack>
          </Center>
        )}
      </Card>
    </Stack>
  );
};

export default SellerChatList;
