import { useState } from "react";
import { toast } from "sonner";

import {
  TextInput,
  Select,
  Textarea,
  NumberInput,
  Group,
  Button,
  Stack,
  Title,
  Box,
  FileButton,
  Image,
  Divider,
  Paper,
  Text,
  ActionIcon,
  Grid,
  MultiSelect,
} from "@mantine/core";
import { useForm } from "@mantine/form";

import { BiPhotoAlbum, BiUpload } from "react-icons/bi";
import { TbTrash } from "react-icons/tb";

import { useGetAllCategory, useListProduct } from "@/hooks/api";
import type { CreateProductRequest } from "@/service";
import { LocationSelector } from "@/components";
import {
  conditionOptions,
  statusOptions,
} from "@/types/enums/productCondition";

const MAX_IMAGES = 10;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function ListNewProductPage() {
  const [images, setImages] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [error, setError] = useState("");

  const { mutate, isPending } = useListProduct();

  const { data, isLoading } = useGetAllCategory();

  const categoryOptions = data?.categories?.map(
    (category: { id: string; name: string }) => ({
      value: category.id,
      label: category.name,
    })
  );

  const form = useForm<CreateProductRequest>({
    initialValues: {
      title: "",
      description: "",
      price: 0,
      condition: "good",
      location: "",
      latitude: 27.71368144101905,
      longitude: 85.31536102294922,
      category: [],
      status: "active",
      images: [],
    },

    validate: {
      title: (value) => (value.trim().length > 0 ? null : "Title is required"),
      price: (value) => (value > 0 ? null : "Price must be greater than 0"),
      description: (value) =>
        value.trim().length > 0 ? null : "Description is required",
      location: (value) =>
        value.trim().length > 0 ? null : "Location is required",
      condition: (value) => (value ? null : "Condition is required"),
      latitude: (value) =>
        value !== null && value !== undefined && !isNaN(value)
          ? null
          : "Latitude is required",
      longitude: (value) =>
        value !== null && value !== undefined && !isNaN(value)
          ? null
          : "Longitude is required",
      category: (value) =>
        value.length > 0 ? null : "Select at least one category",
      status: (value) => (value ? null : "Condition is required"),
    },
  });

  const handleImageUpload = (files: File[]) => {
    setError("");

    const valid = files.filter((file) => file.size <= MAX_FILE_SIZE);
    if (valid.length + images.length > MAX_IMAGES) {
      setError(`You can only upload ${MAX_IMAGES} images`);
      return;
    }

    const urls = valid.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...valid]);
    setPreviewUrls((prev) => [...prev, ...urls]);
  };

  const removeImage = (index: number) => {
    const updatedImages = [...images];
    const updatedPreviews = [...previewUrls];

    updatedImages.splice(index, 1);
    URL.revokeObjectURL(previewUrls[index]);
    updatedPreviews.splice(index, 1);

    setImages(updatedImages);
    setPreviewUrls(updatedPreviews);
  };

  const handleSubmit = (values: typeof form.values) => {
    if (error) {
      toast.error(error);
      return;
    }

    if (images.length === 0) {
      setError("At least one image is required");
      return;
    }
    console.log("Submitted data:", { ...values, images });
    mutate(
      { ...values, images },
      {
        onSuccess: () => {
          form.reset();
          setImages([]);
          setPreviewUrls([]);
          setError("");
        },
      }
    );
  };

  return (
    <Box px="md" py="xl">
      <Title order={2} mb={32} c="green.7" fw={700}>
        List New Product
      </Title>

      <Paper p="xl" shadow="sm" radius="md" withBorder bg="white">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="xl">
            <Stack gap="md">
              <TextInput
                label="Title"
                placeholder="Product title"
                withAsterisk
                size="md"
                {...form.getInputProps("title")}
              />
              <Textarea
                label="Description"
                placeholder="Detailed description"
                minRows={5}
                size="md"
                {...form.getInputProps("description")}
              />
              <NumberInput
                label="Price"
                placeholder="Enter price"
                withAsterisk
                min={0}
                size="md"
                {...form.getInputProps("price")}
              />
              <TextInput
                label="Location"
                placeholder="Product title"
                withAsterisk
                size="md"
                {...form.getInputProps("location")}
              />
              <MultiSelect
                searchable
                disabled={isLoading}
                data={categoryOptions}
                label="Category"
                size="md"
                {...form.getInputProps("category")}
              />

              <Select
                label="Condition"
                placeholder="Select condition"
                data={conditionOptions}
                withAsterisk
                size="md"
                {...form.getInputProps("condition")}
              />
            </Stack>

            <Divider label="Location" labelPosition="center" />

            <Paper p="md" radius="md" bg="gray.0" shadow="xs" withBorder>
              <LocationSelector
                lat={form.values.latitude}
                lng={form.values.longitude}
                onLocationSelect={(lat, lng) => {
                  form.setFieldValue("latitude", lat);
                  form.setFieldValue("longitude", lng);
                }}
              />
              <Group grow gap="md">
                <NumberInput
                  label="Latitude"
                  placeholder="e.g. 37.7749"
                  min={-90}
                  max={90}
                  step={0.000001}
                  size="md"
                  {...form.getInputProps("latitude")}
                />
                <NumberInput
                  label="Longitude"
                  placeholder="e.g. -122.4194"
                  min={-180}
                  max={180}
                  step={0.000001}
                  size="md"
                  {...form.getInputProps("longitude")}
                />
              </Group>
            </Paper>

            <Divider label="Product Images" labelPosition="center" />

            {/* Enhanced Multiple Images Upload Section */}
            <Stack gap="md">
              <Group justify="space-between" align="center">
                <Text size="sm" c="dimmed">
                  Upload up to {MAX_IMAGES} images (JPEG, PNG, WebP • Max 5MB
                  each)
                </Text>
              </Group>

              <FileButton
                multiple
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleImageUpload}
                disabled={images.length >= MAX_IMAGES}
              >
                {(props) => (
                  <Button
                    {...props}
                    variant="outline"
                    color="indigo"
                    radius="md"
                    size="md"
                    fw={600}
                    leftSection={<BiUpload size={18} />}
                    disabled={images.length >= MAX_IMAGES}
                  >
                    {images.length === 0
                      ? "Upload Images"
                      : `Add More Images (${images.length}/${MAX_IMAGES})`}
                  </Button>
                )}
              </FileButton>

              {images.length === 0 && (
                <Paper
                  p="xl"
                  radius="md"
                  bg="gray.0"
                  ta="center"
                  style={{ border: "2px dashed #dee2e6" }}
                >
                  <BiPhotoAlbum size={48} color="#adb5bd" />
                  <Text size="lg" mt="md" c="dimmed">
                    No images uploaded yet
                  </Text>
                  <Text size="sm" c="dimmed">
                    Add photos to showcase your product
                  </Text>
                </Paper>
              )}

              {images.length > 0 && (
                <Box>
                  <Text size="sm" mb="sm" fw={500}>
                    Uploaded Images ({images.length})
                  </Text>
                  <Grid gutter="sm">
                    {previewUrls.map((url, index) => (
                      <Grid.Col key={index} span={{ base: 6, sm: 4, md: 3 }}>
                        <Paper
                          p={4}
                          radius="md"
                          withBorder
                          style={{ position: "relative" }}
                        >
                          <Image
                            src={url}
                            alt={`Product image ${index + 1}`}
                            height={120}
                            fit="cover"
                            radius="sm"
                          />
                          <ActionIcon
                            variant="filled"
                            color="red"
                            size="sm"
                            radius="xl"
                            style={{
                              position: "absolute",
                              top: 8,
                              right: 8,
                              zIndex: 1,
                            }}
                            onClick={() => removeImage(index)}
                          >
                            <TbTrash size={12} />
                          </ActionIcon>

                          {index === 0 && (
                            <Text
                              size="xs"
                              ta="center"
                              c="blue"
                              fw={500}
                              mt={4}
                            >
                              Main Image
                            </Text>
                          )}
                        </Paper>
                      </Grid.Col>
                    ))}
                  </Grid>
                  <Text size="xs" mt="sm" c="dimmed">
                    The first image will be used as the main product image
                  </Text>
                </Box>
              )}
            </Stack>

            <Select
              label="Status"
              placeholder="Select status"
              data={statusOptions}
              size="md"
              {...form.getInputProps("status")}
            />

            <Button
              type="submit"
              fullWidth
              size="lg"
              color="indigo"
              radius="md"
              mt="xl"
              fw={700}
              loading={isPending}
            >
              List Product
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
