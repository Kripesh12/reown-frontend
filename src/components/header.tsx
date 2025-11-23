import {
  Group,
  Text,
  ActionIcon,
  Menu,
  Container,
  Button,
  Box,
  Anchor,
  Paper,
  TextInput,
  Modal,
  Stack,
  Loader,
  Divider,
} from "@mantine/core";
import { FaUser, FaSearch } from "react-icons/fa";
import { useDisclosure } from "@mantine/hooks";
import { useLoginModalStore, useLogoutModalStore } from "@/store/useModalStore";
import { BuyerLoginModal } from "./buyer-login-modal";
import { useBuyerAuthStore } from "@/store/useBuyerAuthStore";
import { BuyerLogoutModal } from "./buyer-logout-modal";
import { useBuyerDetails } from "@/hooks/api";
import { useSearchProducts } from "@/hooks/api";
import { useState } from "react";
import { useDebouncedValue } from "@mantine/hooks";
import type { Product } from "@/lib/types";
import { SearchResults } from "./search-result";

interface SearchResultItem {
  product: Product;
  similarity: number;
}

export function Header() {
  const { openLoginModal } = useLoginModalStore();
  const { openLogoutModal } = useLogoutModalStore();
  const [searchOpened, { open: openSearch, close: closeSearch }] =
    useDisclosure(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery] = useDebouncedValue(searchQuery, 300);

  const { isBuyerAuth, buyer } = useBuyerAuthStore();
  const { isFetching } = useBuyerDetails();

  const { data: searchResults, isLoading: isSearching } =
    useSearchProducts(debouncedQuery);

  // Type guard to ensure we have the correct data structure
  const isValidSearchResults = (data: SearchResultItem[]) => {
    return (
      Array.isArray(data) &&
      data.every(
        (item) =>
          item &&
          typeof item === "object" &&
          "product" in item &&
          "similarity" in item
      )
    );
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.currentTarget.value);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  const results = isValidSearchResults(searchResults) ? searchResults : [];

  return (
    <>
      <Paper
        component="header"
        withBorder
        shadow="xs"
        radius={0}
        pos="sticky"
        top={0}
        style={{ zIndex: 100 }}
      >
        <Container size="xl" py="sm">
          <Group justify="space-between" wrap="nowrap">
            {/* Logo */}
            <Anchor underline="never" c="inherit" href="/">
              <Text fw={900} size="xl" c="teal">
                ReOwn
              </Text>
            </Anchor>

            {/* Search Box - Desktop */}
            <Box flex={1} mx="md" maw={500}>
              <TextInput
                placeholder="Search products..."
                leftSection={<FaSearch size={14} />}
                onClick={openSearch}
                readOnly
                styles={{
                  input: {
                    cursor: "pointer",
                    backgroundColor: "var(--mantine-color-gray-0)",
                  },
                }}
              />
            </Box>

            {/* User Actions */}
            <Group gap="sm" wrap="nowrap">
              {/* Search Icon - Mobile */}
              <ActionIcon
                size="lg"
                variant="subtle"
                radius="md"
                onClick={openSearch}
                visibleFrom="xs"
              >
                <FaSearch />
              </ActionIcon>

              {isBuyerAuth ? (
                <Menu shadow="md" width={200} position="bottom-end" offset={6}>
                  <Menu.Target>
                    <ActionIcon size="lg" variant="subtle" radius="md">
                      <FaUser />
                    </ActionIcon>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Label>Account</Menu.Label>
                    <Menu.Item>
                      {isFetching ? "Loading..." : buyer?.fullName}
                    </Menu.Item>
                    <Menu.Divider />
                    <Menu.Item color="red" onClick={() => openLogoutModal()}>
                      Logout
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              ) : (
                <Button
                  leftSection={<FaUser />}
                  variant="light"
                  color="blue"
                  radius="md"
                  onClick={() => openLoginModal()}
                >
                  Login
                </Button>
              )}
            </Group>
          </Group>
        </Container>
      </Paper>

      {/* Search Modal */}
      <Modal
        opened={searchOpened}
        onClose={closeSearch}
        size="lg"
        padding="md"
        radius="lg"
        title={
          <Text fw={600} size="lg">
            Search Products
          </Text>
        }
        styles={{
          content: {
            display: "flex",
            flexDirection: "column",
            maxHeight: "80vh",
          },
          body: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          },
        }}
      >
        <Stack gap="md" style={{ flex: 1, overflow: "hidden" }}>
          <TextInput
            placeholder="Type to search products..."
            value={searchQuery}
            onChange={handleSearchChange}
            leftSection={<FaSearch size={16} />}
            rightSection={
              searchQuery ? (
                <ActionIcon
                  size="sm"
                  variant="subtle"
                  onClick={handleClearSearch}
                >
                  ✕
                </ActionIcon>
              ) : isSearching ? (
                <Loader size="xs" />
              ) : null
            }
            size="md"
            autoFocus
          />

          <Divider />

          {/* Search Results */}
          <Box style={{ flex: 1, overflow: "auto" }}>
            {!debouncedQuery ? (
              <Stack align="center" justify="center" py="xl">
                <FaSearch size={32} color="var(--mantine-color-gray-4)" />
                <Text c="dimmed" ta="center">
                  Start typing to search for products...
                </Text>
              </Stack>
            ) : isSearching ? (
              <Stack align="center" justify="center" py="xl">
                <Loader size="md" />
                <Text c="dimmed">Searching products...</Text>
              </Stack>
            ) : results.length > 0 ? (
              <SearchResults results={results} onResultClick={closeSearch} />
            ) : (
              <Stack align="center" justify="center" py="xl">
                <FaSearch size={32} color="var(--mantine-color-gray-4)" />
                <Text c="dimmed" ta="center">
                  No products found for "{debouncedQuery}"
                </Text>
                <Text size="sm" c="dimmed" ta="center">
                  Try different keywords or check the spelling
                </Text>
              </Stack>
            )}
          </Box>
        </Stack>
      </Modal>

      <BuyerLoginModal />
      <BuyerLogoutModal />
    </>
  );
}
