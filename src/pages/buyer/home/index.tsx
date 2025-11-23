import { CategoryFilter, ProductList } from "@/components";
import {
  Container,
  Title,
  Stack,
  Text,
  Divider,
  Group,
  Box,
  rem,
  Paper,
  Badge,
} from "@mantine/core";
import { FaFire, FaStar, FaUsers, FaRecycle } from "react-icons/fa";

export default function HomePage() {
  return (
    <Container size="xl" py="xl" mt={30}>
      <Stack gap="4xl">
        {/* Hero Section */}
        <Paper
          radius="xl"
          p={{ base: "lg", md: "xl", lg: "4xl" }}
          style={{
            background:
              "linear-gradient(135deg, #f0f9ff 0%, #e6f7ff 50%, #f0f4ff 100%)",
            border: "1px solid #e1f5fe",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box style={{ position: "relative", zIndex: 2 }}>
            <Group mb="md" gap="xs">
              <FaFire size={24} color="var(--mantine-color-orange-6)" />
              <Badge
                variant="gradient"
                gradient={{ from: "orange", to: "red" }}
                size="lg"
                radius="md"
                px="md"
              >
                Trending Now
              </Badge>
            </Group>

            <Title
              order={1}
              fw={900}
              fz={{ base: rem(32), sm: rem(38), md: rem(48), lg: rem(52) }}
              lh={1.1}
              mb="md"
            >
              Discover Amazing{" "}
              <Text
                component="span"
                variant="gradient"
                gradient={{ from: "teal", to: "blue", deg: 45 }}
                inherit
              >
                Second-Hand
              </Text>{" "}
              Finds
            </Title>

            <Text
              fz={{ base: "md", md: "xl" }}
              c="dimmed"
              maw={600}
              mb="xl"
              lh={1.6}
            >
              Join thousands of buyers and sellers in our sustainable
              marketplace. Find quality pre-loved items at great prices while
              helping the environment.
            </Text>

            {/* Stats Row */}
            <Group gap="xl" mt="lg">
              <Group gap="xs">
                <FaUsers size={18} color="var(--mantine-color-teal-6)" />
                <Text fw={600} size="sm">
                  10K+ Active Users
                </Text>
              </Group>
              <Group gap="xs">
                <FaRecycle size={18} color="var(--mantine-color-green-6)" />
                <Text fw={600} size="sm">
                  Eco-Friendly
                </Text>
              </Group>
            </Group>
          </Box>

          {/* Background decoration */}
          <Box
            style={{
              position: "absolute",
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              background:
                "radial-gradient(circle, rgba(0, 150, 136, 0.1) 0%, transparent 70%)",
              zIndex: 1,
            }}
          />
        </Paper>

        {/* Categories Section */}
        <Box>
          <Stack gap="lg" mb="xl">
            <Box mt={30}>
              <Text
                size="sm"
                fw={600}
                c="teal"
                mb="xs"
                style={{ textTransform: "uppercase", letterSpacing: "0.5px" }}
              >
                Browse Collections
              </Text>
              <Title order={2} fw={800} size={rem(28)} mb="xs" c={"gray.8"}>
                Shop by Category
              </Title>
              <Divider size="sm" color="teal" w={60} />
            </Box>

            <Text size="lg" c="dimmed" maw={600} lh={1.6}>
              Explore our carefully curated categories to find exactly what
              you're looking for. From electronics to fashion, we've got you
              covered.
            </Text>
          </Stack>

          <CategoryFilter />
        </Box>

        {/* Products Section */}
        <Box>
          <Stack gap="lg" mb="xl">
            <Box>
              <Group gap="sm" mb="xs">
                <FaStar size={24} color="var(--mantine-color-yellow-6)" />
                <Text
                  size="sm"
                  fw={600}
                  c="yellow.7"
                  style={{ textTransform: "uppercase", letterSpacing: "0.5px" }}
                >
                  Featured Selection
                </Text>
              </Group>

              <Title order={2} fw={800} size={rem(32)} mb="xs">
                Curated Products
              </Title>
              <Divider size="sm" color="yellow" w={60} />
            </Box>

            <Text size="lg" c="dimmed" maw={600} lh={1.6}>
              Discover handpicked items from our community. Each product is
              quality checked and ready for its new home.
            </Text>
          </Stack>

          <ProductList />
        </Box>
      </Stack>
    </Container>
  );
}
