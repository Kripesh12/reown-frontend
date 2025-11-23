import type { Product } from "@/types";
import { Stack, Group, Title, Badge, Text } from "@mantine/core";

interface ProductHeaderProps {
  product: Product;
}

export function ProductHeader({ product }: ProductHeaderProps) {
  const priceNumber = Number(product?.price ?? 0);

  return (
    <Stack gap="md">
      <Group justify="space-between" wrap="nowrap">
        <Stack gap="xs" flex={1}>
          <Title order={1} size="h2" fw={800} lineClamp={2}>
            {product?.title ?? ""}
          </Title>

          <Group gap="xs">
            <Badge color="teal" variant="light" size="lg" radius="xl">
              {product?.condition}
            </Badge>
            {product?.category?.map((category) => (
              <Badge
                key={category.id}
                variant="outline"
                color="gray"
                size="sm"
                radius="xl"
              >
                {category.name}
              </Badge>
            ))}
          </Group>
        </Stack>
      </Group>

      {/* Price */}
      <Text
        fw={800}
        size="32px"
        variant="gradient"
        gradient={{ from: "teal", to: "green", deg: 135 }}
      >
        Rs {priceNumber.toLocaleString()}
      </Text>
    </Stack>
  );
}
