import type { Product } from "@/types";
import { Stack, Card, Image, Group, Text, ThemeIcon } from "@mantine/core";
import { FaMapMarkerAlt, FaCalendar, FaStar } from "react-icons/fa";

interface ProductImageSectionProps {
  product: Product;
}

export function ProductImageSection({ product }: ProductImageSectionProps) {
  return (
    <Stack gap="md">
      <Card
        radius="lg"
        p={0}
        withBorder
        shadow="md"
        style={{ overflow: "hidden" }}
      >
        <Image
          src={product?.images[0]?.imageUrl}
          height={400}
          radius="lg"
          fit="cover"
        />
      </Card>

      {/* Product Highlights */}
      <Card withBorder radius="lg" p="lg" shadow="sm">
        <Stack gap="sm">
          <Group gap="xs">
            <ThemeIcon variant="light" color="teal" size="sm" radius="xl">
              <FaCalendar size={12} />
            </ThemeIcon>
            <Text size="sm" fw={500}>
              Listed 2 days ago
            </Text>
          </Group>
          <Group gap="xs">
            <ThemeIcon variant="light" color="blue" size="sm" radius="xl">
              <FaStar size={12} />
            </ThemeIcon>
            <Text size="sm" fw={500}>
              Excellent condition
            </Text>
          </Group>
          <Group gap="xs">
            <ThemeIcon variant="light" color="orange" size="sm" radius="xl">
              <FaMapMarkerAlt size={12} />
            </ThemeIcon>
            <Text size="sm" fw={500}>
              {product?.location}
            </Text>
          </Group>
        </Stack>
      </Card>
    </Stack>
  );
}
