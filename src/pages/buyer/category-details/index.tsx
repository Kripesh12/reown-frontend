import { useParams } from "react-router-dom";
import {
  Container,
  Title,
  Stack,
  Text,
  Grid,
  Skeleton,
  Alert,
  Box,
  SimpleGrid,
  Divider,
} from "@mantine/core";
import { FaExclamationTriangle } from "react-icons/fa";
import { useGetProductsByCategory } from "@/hooks/api";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components";

export default function CategoryPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError, error } = useGetProductsByCategory(id);

  const category = data?.data?.category ?? "Category";
  const products: Product[] = data?.data?.products ?? [];

  return (
    <Container size="xl" py="xl">
      <Stack gap="xl">
        {isLoading ? (
          <Skeleton height={40} width={200} />
        ) : isError ? (
          <Alert
            icon={<FaExclamationTriangle />}
            title="Error"
            color="red"
            variant="light"
          >
            {(error as Error)?.message ?? "Failed to load category"}
          </Alert>
        ) : (
          <Stack gap="xs">
            {isLoading ? (
              <Skeleton height={36} width={200} radius="sm" />
            ) : (
              <>
                <Title order={1} fw={900} size="2rem" tt="capitalize">
                  {category}
                </Title>
                <Text size="md" c="dimmed" fw={500}>
                  {products.length}{" "}
                  {products.length === 1 ? "product" : "products"} available
                </Text>
                <Divider mt="sm" />
              </>
            )}
          </Stack>
        )}

        {isLoading && (
          <Grid gutter="lg">
            {Array.from({ length: 6 }).map((_, i) => (
              <Grid.Col key={i} span={{ base: 12, sm: 6, md: 4 }}>
                <Skeleton height={220} radius="md" />
              </Grid.Col>
            ))}
          </Grid>
        )}

        {!isLoading && !isError && products.length === 0 && (
          <Text c="dimmed">No products found in this category.</Text>
        )}

        {/* Products grid */}
        {!isLoading && !isError && products.length > 0 && (
          <Stack>
            <Box>
              <SimpleGrid
                cols={{ base: 1, sm: 2, md: 3, lg: 4 }}
                spacing="lg"
                verticalSpacing="xl"
              >
                {products?.map((product: Product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </SimpleGrid>
            </Box>
          </Stack>
        )}
      </Stack>
    </Container>
  );
}
