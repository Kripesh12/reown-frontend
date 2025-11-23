import React from "react";
import {
  Stack,
  Card,
  Group,
  Avatar,
  Box,
  Text,
  ActionIcon,
  Badge,
  rem,
} from "@mantine/core";
import { MdEdit, MdDelete } from "react-icons/md";
import type { Product } from "../../../../../types/products";

interface ProductCardListMobileProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export const ProductCardListMobile: React.FC<ProductCardListMobileProps> = ({
  products,
  onEdit,
  onDelete,
}) => {
  return (
    <Stack gap="md">
      {products.map((product) => (
        <Card
          key={product.id}
          radius="md"
          shadow="xs"
          p="md"
          withBorder
          bg="white"
        >
          <Group justify="space-between" align="flex-start">
            <Group align="center">
              <Avatar
                src={product?.images[0]?.imageUrl}
                size={48}
                radius="md"
              />
              <Box>
                <Text fw={600}>{product.title}</Text>
                <Text
                  fz="sm"
                  c="indigo.7"
                  fw={700}
                  style={{ marginTop: rem(2) }}
                >
                  {product.price}
                </Text>
              </Box>
            </Group>
            <Group gap={4}>
              <ActionIcon
                variant="light"
                color="indigo"
                onClick={() => onEdit(product)}
                aria-label="Edit"
                size="lg"
              >
                <MdEdit size={18} />
              </ActionIcon>
              <ActionIcon
                variant="light"
                color="red"
                onClick={() => onDelete(product)}
                aria-label="Delete"
                size="lg"
              >
                <MdDelete size={18} />
              </ActionIcon>
            </Group>
          </Group>
          <Group mt="md" gap="xs">
            {product.category.map((category) => (
              <Badge color="blue" key={category.id} variant="light" radius="sm">
                {category.name}
              </Badge>
            ))}
          </Group>
        </Card>
      ))}
    </Stack>
  );
};
