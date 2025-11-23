// src/components/product/product-card-list-mobile.tsx
import {
  Card,
  Group,
  Stack,
  Text,
  Badge,
  Image,
  Button,
  Divider,
  Box,
  Tooltip,
} from "@mantine/core";
import type { Product } from "@/lib/types";
import {
  getPrimaryImageUrl,
  getPrimaryCategoryName,
  getAllCategoryNames,
  getPriceNumber,
  getLatLng,
} from "@/lib/types";

type ProductCardListMobileProps = {
  products: Product[];
  onOpenDetails: (id: string) => void;
  currency?: string;
  emptyState?: React.ReactNode;
  showCategory?: boolean;
};

const conditionLabel: Record<Product["condition"], string> = {
  new: "New",
  like_new: "Like New",
  good: "Good",
  fair: "Fair",
  poor: "Poor",
};

export function ProductCardListMobile({
  products,
  onOpenDetails,
  currency = "Rs ",
  emptyState,
  showCategory = true,
}: ProductCardListMobileProps) {
  if (!products || products.length === 0) {
    return (
      <Box p="md">
        {emptyState ?? <Text c="dimmed">No products found.</Text>}
      </Box>
    );
  }

  return (
    <Stack gap="sm" p="xs">
      {products.map((p, idx) => {
        const img = getPrimaryImageUrl(p);
        const primaryCat = getPrimaryCategoryName(p);
        const allCats = getAllCategoryNames(p);
        const price = getPriceNumber(p);
        const latlng = getLatLng(p);

        return (
          <Card key={p.id} withBorder radius="md" shadow="xs" padding="sm">
            <Group align="flex-start" gap="sm" wrap="nowrap">
              <Box w={96}>
                <Image
                  src={img}
                  alt={p.title}
                  radius="sm"
                  h={88}
                  w={96}
                  fit="cover"
                />
              </Box>

              <Stack gap={6} style={{ flex: 1 }}>
                <Group justify="space-between" align="flex-start">
                  <Text fw={600} size="sm" lineClamp={2}>
                    {p.title}
                  </Text>
                  {showCategory && <Badge size="xs">{primaryCat}</Badge>}
                </Group>

                <Group gap="xs">
                  <Badge size="xs" variant="light">
                    {conditionLabel[p.condition]}
                  </Badge>
                  {allCats.length > 1 && (
                    <Tooltip label={allCats.join(", ")}>
                      <Badge size="xs" variant="outline" color="gray">
                        +{allCats.length - 1}
                      </Badge>
                    </Tooltip>
                  )}
                </Group>

                <Text fw={700} c="teal" size="sm">
                  {currency}
                  {price.toFixed(0)}
                </Text>

                {latlng && (
                  <Text size="xs" c="dimmed">
                    {latlng.lat.toFixed(4)}, {latlng.lng.toFixed(4)}
                  </Text>
                )}

                <Group gap="xs" grow>
                  <Button
                    size="xs"
                    variant="light"
                    onClick={() => onOpenDetails(p.id)}
                  >
                    View
                  </Button>
                </Group>
              </Stack>
            </Group>

            {idx < products.length - 1 && <Divider mt="sm" />}
          </Card>
        );
      })}
    </Stack>
  );
}
