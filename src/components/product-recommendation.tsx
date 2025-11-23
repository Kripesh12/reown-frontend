import { Container, SimpleGrid, Stack } from "@mantine/core";
import { ProductCard } from "./product-card";
import type { Product } from "@/lib/types";
import { useGetRecommendation } from "@/hooks/api";
import { EmptyState } from "./empty-state";

export function ProductRecommendation({ id }: { id: string }) {
  const { data } = useGetRecommendation(id);

  const noProducts = !data || data.length === 0;

  return (
    <Container size="xl">
      <Stack>
        {noProducts ? (
          <EmptyState message="No products found" />
        ) : (
          <SimpleGrid
            cols={{ base: 1, sm: 2, md: 3, lg: 4 }}
            spacing="lg"
            verticalSpacing="xl"
          >
            {data.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </SimpleGrid>
        )}
      </Stack>
    </Container>
  );
}
