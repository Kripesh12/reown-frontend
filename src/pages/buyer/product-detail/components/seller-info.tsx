import type { Seller } from "@/types";
import { Stack, Group, Text, Avatar, Rating, Card } from "@mantine/core";

interface SellerInfoProps {
  seller: Seller;
}

export function SellerInfo({ seller }: SellerInfoProps) {
  return (
    <Card withBorder radius="lg" p="lg" shadow="sm">
      <Stack gap="md">
        <Text fw={700} size="lg">
          Seller Information
        </Text>
        <Group gap="md">
          <Avatar radius="xl" size="lg" src={seller?.fullName} />
          <Stack gap={2} flex={1}>
            <Text fw={600} size="md">
              {seller.fullName}
            </Text>
            <Group gap="xs">
              <Rating value={4.5} fractions={2} size="sm" readOnly />
              <Text size="sm" c="dimmed">
                (24 reviews)
              </Text>
            </Group>
            <Text size="sm" c="dimmed">
              Active 2 hours ago
            </Text>
          </Stack>
        </Group>
      </Stack>
    </Card>
  );
}
