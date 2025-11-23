import { useSellerDetails } from "@/hooks/api";
import { useAuthStore } from "@/store/useAuthStore";
import {
  AppShell,
  Burger,
  Group,
  Text,
  Stack,
  NavLink,
  ScrollArea,
  Avatar,
  rem,
  ThemeIcon,
  Divider,
  Box,
  ActionIcon,
  Tooltip,
  Paper,
  Menu,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useEffect } from "react";
import {
  MdChat,
  MdInventory2,
  MdLogout,
  MdNotifications,
  MdQuestionAnswer,
  MdSearch,
} from "react-icons/md";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

export function DashboardLayout() {
  const [opened, { toggle }] = useDisclosure();
  const location = useLocation();
  const navigate = useNavigate();
  const { isFetching } = useSellerDetails();
  const { seller } = useAuthStore();
  const navigationItems = [
    {
      label: "Products",
      icon: MdInventory2,
      path: "/seller-dashboard/products",
    },
    {
      label: "Chats",
      icon: MdChat,
      path: "/seller-dashboard/chats",
    },
    {
      label: "Comments",
      icon: MdQuestionAnswer,
      path: "/seller-dashboard/comments",
    },
  ];

  useEffect(() => {});

  return (
    <AppShell
      padding={0}
      header={{ height: 70 }}
      navbar={{
        width: 280,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
      withBorder={false}
      bg="gray.0"
    >
      <AppShell.Header
        px="xl"
        withBorder={false}
        bg="white"
        style={{
          borderBottom: "1px solid var(--mantine-color-gray-2)",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
        }}
      >
        <Group h="100%" justify="space-between">
          <Group>
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
              color="gray.6"
            />
            <Group gap="xs">
              <Box
                w={32}
                h={32}
                bg="gradient-to-br from-blue-500 to-blue-600"
                style={{
                  borderRadius: rem(8),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text c="white" fw={700} size="sm">
                  R
                </Text>
              </Box>
              <Text fw={700} size="xl" c="gray.8">
                Reown
              </Text>
            </Group>
          </Group>

          <Group gap="md">
            <Tooltip label="Search">
              <ActionIcon variant="subtle" color="gray" size="lg" radius="md">
                <MdSearch size={20} />
              </ActionIcon>
            </Tooltip>
            <Tooltip label="Notifications">
              <ActionIcon variant="subtle" color="gray" size="lg" radius="md">
                <MdNotifications size={20} />
              </ActionIcon>
            </Tooltip>
            <Menu shadow="md" width={200} position="bottom-end" offset={6}>
              <Menu.Target>
                <Avatar
                  size={36}
                  radius="xl"
                  bg="gradient-to-br from-blue-500 to-blue-600"
                  style={{ cursor: "pointer" }}
                />
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Label>Account</Menu.Label>
                <Group p="md">
                  <Stack align="center" gap={4}>
                    <Avatar
                      radius="xl"
                      src={seller?.fullName}
                      alt={seller?.fullName}
                    />

                    <Text fw={600} size="sm">
                      {isFetching ? "Loading..." : seller?.fullName}
                    </Text>
                    <Text size="xs" c="dimmed">
                      {isFetching ? "Loading..." : seller?.email}
                    </Text>
                  </Stack>
                </Group>

                <Menu.Divider />

                <Link to={"/seller-dashboard/products"}>
                  <Menu.Item>My Products</Menu.Item>
                </Link>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar
        p={0}
        bg="white"
        withBorder={false}
        style={{
          borderRight: "1px solid var(--mantine-color-gray-2)",
          boxShadow: "1px 0 3px rgba(0, 0, 0, 0.05)",
        }}
      >
        <Stack h="100%" gap={0}>
          <Box px="xl" py="lg">
            <Text size="xs" tt="uppercase" fw={600} c="gray.6" mb="md">
              Navigation
            </Text>
          </Box>

          <ScrollArea style={{ flex: 1 }} px="md">
            <Stack gap={4}>
              {navigationItems.map((item) => {
                const isActive = location.pathname.startsWith(item.path);

                return (
                  <NavLink
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    label={
                      <Group justify="space-between" w="100%">
                        <Text
                          fw={500}
                          size="md"
                          c={isActive ? "green.9" : "gray"}
                        >
                          {item.label}
                        </Text>
                      </Group>
                    }
                    leftSection={
                      <ThemeIcon
                        variant="light"
                        color={isActive ? "green" : "gray"}
                        size="md"
                        radius="md"
                        bg={isActive ? "blue.0" : "transparent"}
                      >
                        <item.icon size={20} />
                      </ThemeIcon>
                    }
                    active={isActive}
                    color="blue"
                    fw={500}
                    px="md"
                    py="sm"
                    mb={2}
                    style={{
                      backgroundColor: isActive
                        ? "var(--mantine-color-green-0)"
                        : "transparent",
                      border: isActive
                        ? "1px solid var(--mantine-color-green-2)"
                        : "1px solid transparent",
                      transition: "all 0.2s ease",
                      cursor: "pointer",
                      borderRadius: "18px",
                    }}
                  />
                );
              })}
            </Stack>
          </ScrollArea>

          <Box>
            <Divider color="gray.2" />
            <Box p="md">
              <NavLink
                label="Logout"
                leftSection={
                  <ThemeIcon
                    variant="light"
                    color="red"
                    size="md"
                    radius="md"
                    bg="red.0"
                  >
                    <MdLogout size={18} />
                  </ThemeIcon>
                }
                fw={500}
                px="md"
                py="sm"
                color="red"
                style={{
                  transition: "all 0.2s ease",
                  cursor: "pointer",
                }}
                onClick={() => {
                  navigate("/");
                  localStorage.clear();
                  sessionStorage.clear();
                }}
              />
            </Box>
          </Box>
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main bg="gray.0">
        <Paper
          bg="white"
          m="lg"
          p="xl"
          mih={`calc(100vh - ${rem(70 + 40)})`}
          shadow="lg"
          radius={"lg"}
        >
          <Outlet />
        </Paper>
      </AppShell.Main>
    </AppShell>
  );
}
