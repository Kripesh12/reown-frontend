import {
  Card,
  Image,
  Button,
  Text,
  Badge,
  Group,
  Stack,
  Box,
  rem,
} from "@mantine/core";
import type { Product } from "@/lib/types";
import {
  getPrimaryImageUrl,
  getPrimaryCategoryName,
  getPriceNumber,
} from "@/lib/types";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";

type ProductCardProps = {
  product: Product;
};

const conditionConfig: Record<
  Product["condition"],
  { label: string; color: string }
> = {
  new: { label: "New", color: "green" },
  like_new: { label: "Like New", color: "teal" },
  good: { label: "Good", color: "blue" },
  fair: { label: "Fair", color: "yellow" },
  poor: { label: "Poor", color: "orange" },
};

export function ProductCard({ product }: ProductCardProps) {
  const img = getPrimaryImageUrl(product);
  const primaryCat = getPrimaryCategoryName(product);
  const price = getPriceNumber(product);
  const navigate = useNavigate();
  const condition = conditionConfig[product.condition];

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigate(`/product/${product.id}`);
  };

  return (
    <Card
      withBorder
      radius="lg"
      padding="lg"
      style={{
        transition: "all 0.2s ease",
        cursor: "pointer",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
      onClick={handleClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "var(--mantine-shadow-xs)";
      }}
    >
      {/* Image Section */}
      <Card.Section mb="md">
        <Image
          src={img}
          alt={product.title}
          height={180}
          fit="cover"
          radius="md"
          fallbackSrc="/placeholder-image.jpg"
        />
      </Card.Section>

      {/* Content Section */}
      <Stack gap="md" style={{ flex: 1 }}>
        {/* Badges */}
        <Group justify="space-between">
          <Badge variant="light" color={condition.color} size="sm" radius="sm">
            {condition.label}
          </Badge>
          <Badge variant="outline" color="blue" size="sm" radius="sm">
            {primaryCat}
          </Badge>
        </Group>

        {/* Title */}
        <Text
          fw={600}
          lineClamp={2}
          size="md"
          style={{
            minHeight: rem(48),
            lineHeight: 1.4,
          }}
        >
          {product.title}
        </Text>

        {/* Location */}
        {product.location && (
          <Group gap="xs">
            <FaMapMarkerAlt size={12} color="var(--mantine-color-gray-6)" />
            <Text size="sm" c="dimmed" lineClamp={1}>
              {product.location}
            </Text>
          </Group>
        )}

        {/* Price and CTA */}
        <Box mt="auto">
          <Text fw={700} c="teal" size="xl" mb="md">
            Rs {price.toFixed(0)}
          </Text>

          <Button
            fullWidth
            radius="md"
            variant="light"
            color="teal"
            size="md"
            onClick={handleClick}
          >
            View Details
          </Button>
        </Box>
      </Stack>
    </Card>
  );
}
