import { Stack, Group, Text, Image, rem, Badge, Box } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import type { Product } from "@/lib/types";
import { getPrimaryImageUrl, getPriceNumber } from "@/lib/types";

interface SearchResultItem {
  product: Product;
  similarity: number;
}

interface SearchResultsProps {
  results: SearchResultItem[];
  onResultClick: () => void;
}

export function SearchResults({ results, onResultClick }: SearchResultsProps) {
  const navigate = useNavigate();

  const handleProductClick = (productId: string) => {
    onResultClick();
    navigate(`/product/${productId}`);
  };

  // Convert similarity to percentage for display
  const getSimilarityPercentage = (similarity: number) => {
    return Math.round(similarity * 100);
  };

  return (
    <Stack gap="xs">
      <Text size="sm" c="dimmed">
        Found {results.length} {results.length === 1 ? "product" : "products"}
      </Text>

      <Stack gap="xs">
        {results.map((item) => (
          <Group
            key={item.product.id}
            gap="md"
            p="sm"
            align="flex-start"
            wrap="nowrap"
            style={{
              borderRadius: rem(8),
              cursor: "pointer",
              transition: "background-color 0.2s ease",
            }}
            onClick={() => handleProductClick(item.product.id)}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor =
                "var(--mantine-color-gray-0)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            {/* Left: Image - Fixed width */}
            <Box style={{ width: rem(60), flexShrink: 0 }}>
              <Image
                src={getPrimaryImageUrl(item.product)}
                alt={item.product.title}
                width={60}
                height={60}
                radius="md"
                fit="cover"
                fallbackSrc="/placeholder-image.jpg"
              />
            </Box>

            {/* Right: Content - Takes remaining space */}
            <Box style={{ flex: 1, minWidth: 0 }}>
              <Group
                justify="space-between"
                align="flex-start"
                wrap="nowrap"
                mb={6}
              >
                <Text fw={600} size="sm" lineClamp={2} style={{ flex: 1 }}>
                  {item.product.title}
                </Text>
                <Badge
                  variant="light"
                  color="blue"
                  size="xs"
                  title={`${getSimilarityPercentage(item.similarity)}% match`}
                  style={{ flexShrink: 0, marginLeft: rem(8) }}
                >
                  {getSimilarityPercentage(item.similarity)}%
                </Badge>
              </Group>

              <Text fw={700} c="teal" size="sm" mb={4}>
                Rs {getPriceNumber(item.product).toFixed(0)}
              </Text>

              <Text size="xs" c="dimmed" lineClamp={1}>
                {item.product.location} • {item.product.condition}
              </Text>
            </Box>
          </Group>
        ))}
      </Stack>
    </Stack>
  );
}
