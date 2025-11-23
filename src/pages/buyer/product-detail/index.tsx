import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Grid,
  Stack,
  Group,
  Button,
  Card,
  rem,
  Text,
  Box,
  Title,
  Divider,
} from "@mantine/core";
import { FaChevronLeft } from "react-icons/fa";
import { useGetProductById, useStartChat } from "@/hooks/api";
import { useBuyerAuthStore } from "@/store/useBuyerAuthStore";
import { toast } from "sonner";
import { useLoginModalStore } from "@/store/useModalStore";
import { LoadingState } from "./components/loading-state";
import { ErrorState } from "./components/error-state";
import { ProductImageSection } from "./components/product-image";
import { ProductHeader } from "./components/product-header";
import { ProductDescription } from "./components/product-description";
import { SellerInfo } from "./components/seller-info";
import { CommentSection } from "./components/comment-section";
import { ProductRecommendation } from "@/components";
import { useEffect } from "react";

export default function ProductDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, isError, error } = useGetProductById(id);
  const { buyer } = useBuyerAuthStore();
  const { openLoginModal } = useLoginModalStore();
  const { mutate, isPending } = useStartChat();

  function handleUserChat() {
    if (!buyer) {
      toast.error("Please login to use this feature");
      navigate("/");
      openLoginModal();
      return;
    }
    if (product) {
      mutate(
        { userId: buyer?.id, sellerId: product?.seller.id },
        {
          onSuccess: (data) => {
            navigate(`/chat/${data?.id}`);
          },
        }
      );
    }
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (isLoading) {
    return (
      <Container size="lg" py="xl">
        <BackButton />
        <LoadingState />
      </Container>
    );
  }

  if (isError || !product) {
    return (
      <Container size="lg" py="xl">
        <BackButton />
        <ErrorState error={error} />
      </Container>
    );
  }

  return (
    <Container size="lg" py="xl">
      <BackButton />

      <Grid gutter="xl">
        {/* LEFT: Product Image */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <ProductImageSection product={product} />
        </Grid.Col>

        {/* RIGHT: Product Info */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Stack gap="lg">
            <Card withBorder radius="lg" p="lg" shadow="sm">
              <ProductHeader product={product} />
            </Card>

            <ProductDescription product={product} />

            <SellerInfo seller={product.seller} />

            <Button
              onClick={handleUserChat}
              loading={isPending}
              radius="xl"
              variant="gradient"
              gradient={{ from: "teal", to: "green", deg: 135 }}
              size="lg"
              fullWidth
              mt="sm"
              h={rem(50)}
              fz={rem(16)}
              fw={700}
            >
              Contact Seller
            </Button>
          </Stack>
        </Grid.Col>

        {/* COMMENTS SECTION */}
        <Grid.Col span={12} mt="xl">
          <CommentSection productId={product.id} />
        </Grid.Col>
      </Grid>

      {/* IMPROVED SIMILAR PRODUCTS SECTION */}
      <Box mt={rem(80)}>
        <Divider
          my="xl"
          label={
            <Title order={2} size={rem(24)} fw={700}>
              Similar Products
            </Title>
          }
          labelPosition="center"
        />

        <Card
          withBorder
          radius="lg"
          p="md"
          shadow="sm"
          style={{
            background: "linear-gradient(145deg, #f8f9fa 0%, #e9ecef 100%)",
          }}
        >
          <Stack gap="md">
            <Text size="sm" c="dimmed" ta="center" mb="sm">
              Discover more items you might like
            </Text>

            {id && (
              <Box p={rem(8)}>
                <ProductRecommendation id={id} />
              </Box>
            )}
          </Stack>
        </Card>
      </Box>
    </Container>
  );
}

function BackButton() {
  const navigate = useNavigate();

  return (
    <Group mb="lg">
      <Button
        variant="light"
        leftSection={<FaChevronLeft size={14} />}
        onClick={() => navigate(-1)}
        color="gray"
        size="sm"
        radius="xl"
      >
        Back
      </Button>
    </Group>
  );
}
