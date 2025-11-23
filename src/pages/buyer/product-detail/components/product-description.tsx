import type { Product } from "@/types";
import { Stack, Group, Text, Paper, ThemeIcon, Card } from "@mantine/core";
import { FaRegCommentDots } from "react-icons/fa";

interface ProductDescriptionProps {
  product: Product;
}

export function ProductDescription({ product }: ProductDescriptionProps) {
  return (
    <Card withBorder radius="lg" p="lg" shadow="sm">
      <Stack gap="md">
        <Group gap="xs">
          <ThemeIcon variant="light" color="indigo" size="md" radius="xl">
            <FaRegCommentDots size={16} />
          </ThemeIcon>
          <Text fw={700} size="lg">
            Description
          </Text>
        </Group>
        <Paper radius="md" p="md" bg="gray.0">
          <Text size="sm" lh={1.6} style={{ whiteSpace: "pre-wrap" }}>
            {product?.description ?? "No description provided"}
          </Text>
        </Paper>
      </Stack>
    </Card>
  );
}
