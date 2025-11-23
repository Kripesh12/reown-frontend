import { useGetAllCategory } from "@/hooks/api";
import type { Category } from "@/types";
import {
  Container,
  Badge,
  Paper,
  Group,
  Skeleton,
  Text,
  rem,
} from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import { useNavigate } from "react-router-dom";
import { MdCategory } from "react-icons/md";

export function CategoryFilter() {
  const { data: categoryData, isLoading } = useGetAllCategory();
  const navigate = useNavigate();

  const categories = categoryData?.categories ?? [];

  if (isLoading) {
    return (
      <Container size="xl" px="xs" mb="xl">
        <Paper withBorder radius="lg" p="md" shadow="sm">
          <Group gap="sm">
            {Array.from({ length: 8 }).map((_, index) => (
              <Skeleton
                key={index}
                height={rem(40)}
                width={rem(100)}
                radius="md"
              />
            ))}
          </Group>
        </Paper>
      </Container>
    );
  }

  if (categories.length === 0) {
    return null; // Don't show anything if no categories
  }

  return (
    <Container size="xl" px="xs" mb="xl">
      <Paper
        withBorder
        radius="lg"
        p="xl"
        shadow="sm"
        style={{
          background: "linear-gradient(145deg, #f8f9fa 0%, #ffffff 100%)",
          border: "1px solid #e9ecef",
        }}
      >
        <Group mb="md" gap="xs">
          <MdCategory size={20} color="var(--mantine-color-teal-6)" />
          <Text fw={600} size="lg" c="dark">
            Browse Categories
          </Text>
        </Group>

        <Carousel
          slideSize="auto"
          slideGap="lg"
          styles={{
            control: {
              backgroundColor: "var(--mantine-color-white)",
              border: "1px solid var(--mantine-color-gray-3)",
              color: "var(--mantine-color-teal-6)",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            },
            indicator: {
              backgroundColor: "var(--mantine-color-gray-4)",
              width: rem(8),
              height: rem(8),
              transition: "width 250ms ease",
            },
          }}
          controlsOffset="xs"
        >
          {categories.map((category: Category) => (
            <Carousel.Slide
              key={category.id}
              style={{ maxWidth: "fit-content" }}
            >
              <Badge
                variant="gradient"
                py={30}
                px={20}
                gradient={{ from: "teal", to: "cyan", deg: 45 }}
                size="xl"
                radius="lg"
                onClick={() => navigate(`/category/${category.id}`)}
                style={{
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  border: "1px solid rgba(255,255,255,0.2)",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                {category.name}
              </Badge>
            </Carousel.Slide>
          ))}
        </Carousel>
      </Paper>
    </Container>
  );
}
