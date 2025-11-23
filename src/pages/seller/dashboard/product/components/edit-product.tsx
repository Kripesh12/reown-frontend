import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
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
  Divider,
  Paper,
  Text,
  ActionIcon,
  Grid,
  MultiSelect,
  Image,
} from "@mantine/core";
import { useForm } from "@mantine/form";

import { BiPhotoAlbum, BiUpload } from "react-icons/bi";
import { TbTrash } from "react-icons/tb";

import {
  useEditProduct,
  useGetAllCategory,
  useGetProductById,
} from "@/hooks/api";
import { LocationSelector } from "@/components";
import {
  conditionOptions,
  statusOptions,
} from "@/types/enums/productCondition";
import type { EditProductRequest } from "@/service";
import type { Category, ImageType } from "@/types";
import type { ProductCondition } from "@/types/enums/product";

const MAX_IMAGES = 10;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function EditProductPage() {
  const { productId } = useParams<{ productId: string }>();
  const { mutate: editProduct, isPending: isEditing } = useEditProduct();

  const [newImages, setNewImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [error, setError] = useState("");

  const { data: productData, isLoading: isProductLoading } =
    useGetProductById(productId);
  const { data: categoriesData, isLoading: isCategoriesLoading } =
    useGetAllCategory();

  const categoryOptions = categoriesData?.categories?.map(
    (category: { id: string; name: string }) => ({
      value: category.id,
      label: category.name,
    })
  );

  const form = useForm<EditProductRequest>({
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
      existingImages: [],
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
      status: (value) => (value ? null : "Status is required"),
    },
  });

  // Prefill form with product data when it's loaded
  useEffect(() => {
    if (productData) {
      const categoryIds = productData.category
        ? productData.category.map((cat: Category) => cat.id)
        : [];
      const imageUrls = productData.images
        ? productData.images.map((img: ImageType) => img.imageUrl)
        : [];

      form.setValues({
        title: productData.title || "",
        description: productData.description || "",
        price:
          typeof productData.price === "string"
            ? parseFloat(productData.price)
            : productData.price || 0,
        condition: (productData.condition as ProductCondition) || "good",
        location: productData.location || "",
        latitude: productData.latitude || 27.71368144101905,
        longitude: productData.longitude || 85.31536102294922,
        category: categoryIds,
        status: productData.status || "active",
        images: [],
        existingImages: imageUrls,
      });

      setExistingImages(imageUrls);
      setPreviewUrls(imageUrls);
    }
  }, [productData]);

  const handleImageUpload = (files: File[]) => {
    setError("");

    const valid = files.filter((file) => file.size <= MAX_FILE_SIZE);

    // Check against total preview URLs (existing + new)
    if (valid.length + previewUrls.length > MAX_IMAGES) {
      setError(`You can only upload ${MAX_IMAGES} images total`);
      return;
    }

    // Check individual file sizes
    const oversizedFiles = files.filter((file) => file.size > MAX_FILE_SIZE);
    if (oversizedFiles.length > 0) {
      setError(`Some files exceed the ${MAX_FILE_SIZE / 1024 / 1024}MB limit`);
      return;
    }

    const urls = valid.map((file) => URL.createObjectURL(file));
    setNewImages((prev) => [...prev, ...valid]);
    setPreviewUrls((prev) => [...prev, ...urls]);
  };

  const removeImage = (index: number) => {
    const urlToRemove = previewUrls[index];
    const isNewImage = urlToRemove.startsWith("blob:");

    if (isNewImage) {
      // Remove from newImages by finding the corresponding blob URL
      const newImageIndex = newImages.findIndex((_, i) => {
        const blobUrl = URL.createObjectURL(newImages[i]);
        const result = blobUrl === urlToRemove;
        URL.revokeObjectURL(blobUrl); // Clean up temporary URL
        return result;
      });

      if (newImageIndex !== -1) {
        setNewImages((prev) => {
          const updated = [...prev];
          updated.splice(newImageIndex, 1);
          return updated;
        });
      }

      // Revoke the blob URL
      URL.revokeObjectURL(urlToRemove);
    } else {
      // Remove from existingImages
      setExistingImages((prev) => prev.filter((img) => img !== urlToRemove));

      // Also update form values
      form.setFieldValue(
        "existingImages",
        form.values.existingImages?.filter((img) => img !== urlToRemove) || []
      );
    }

    // Remove from preview URLs
    setPreviewUrls((prev) => {
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  };

  const handleSubmit = (values: typeof form.values) => {
    if (error) {
      toast.error(error);
      return;
    }

    if (previewUrls.length === 0) {
      setError("At least one image is required");
      return;
    }

    // Prepare the data for editing
    const editData: EditProductRequest = {
      ...values,
      images: newImages, // Newly uploaded files
      existingImages: existingImages, // Existing backend images to keep
    };

    console.log("Updated product data:", {
      ...editData,
      newImageCount: newImages.length,
      existingImageCount: existingImages.length,
      totalImages: previewUrls.length,
    });

    editProduct(
      {
        id: productId!,
        data: editData,
      },
      {
        onSuccess: () => {
          toast.success("Product updated successfully!");
          setError("");
        },
        onError: (error) => {
          console.error("Failed to update product:", error);
          toast.error("Failed to update product. Please try again.");
        },
      }
    );
  };

  const clearAllImages = () => {
    // Revoke all blob URLs
    previewUrls.forEach((url) => {
      if (url.startsWith("blob:")) {
        URL.revokeObjectURL(url);
      }
    });

    setNewImages([]);
    setExistingImages([]);
    setPreviewUrls([]);
    form.setFieldValue("existingImages", []);
  };

  if (isProductLoading) {
    return (
      <Box px="md" py="xl">
        <Title order={2} mb={32} c="green.7" fw={700}>
          Edit Product
        </Title>
        <Paper p="xl" shadow="sm" radius="md" withBorder bg="white">
          <Text ta="center">Loading product data...</Text>
        </Paper>
      </Box>
    );
  }

  return (
    <Box px="md" py="xl">
      <Title order={2} mb={32} c="green.7" fw={700}>
        Edit Product
      </Title>

      <Paper p="xl" shadow="sm" radius="md" withBorder bg="white">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="xl">
            {/* Basic Information Section */}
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
                placeholder="Product location"
                withAsterisk
                size="md"
                {...form.getInputProps("location")}
              />
              <MultiSelect
                searchable
                disabled={isCategoriesLoading}
                data={categoryOptions}
                label="Category"
                placeholder="Select categories"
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

            {/* Location Section */}
            <Paper p="md" radius="md" bg="gray.0" shadow="xs" withBorder>
              <LocationSelector
                lat={form.values.latitude}
                lng={form.values.longitude}
                onLocationSelect={(lat, lng) => {
                  form.setFieldValue("latitude", lat);
                  form.setFieldValue("longitude", lng);
                }}
              />
              <Group grow gap="md" mt="md">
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
                {previewUrls.length > 0 && (
                  <Button
                    variant="subtle"
                    color="red"
                    size="xs"
                    onClick={clearAllImages}
                  >
                    Clear All
                  </Button>
                )}
              </Group>

              <FileButton
                multiple
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleImageUpload}
                disabled={previewUrls.length >= MAX_IMAGES}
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
                    disabled={previewUrls.length >= MAX_IMAGES}
                  >
                    {previewUrls.length === 0
                      ? "Upload Images"
                      : `Add More Images (${previewUrls.length}/${MAX_IMAGES})`}
                  </Button>
                )}
              </FileButton>

              {error && (
                <Text size="sm" c="red">
                  {error}
                </Text>
              )}

              {previewUrls.length === 0 && (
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

              {previewUrls.length > 0 && (
                <Box>
                  <Group justify="space-between" align="center" mb="sm">
                    <Text size="sm" fw={500}>
                      Product Images ({previewUrls.length})
                      {newImages.length > 0 && ` • ${newImages.length} new`}
                    </Text>
                  </Group>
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

                          {url.startsWith("blob:") && (
                            <Text
                              size="xs"
                              ta="center"
                              c="green"
                              fw={500}
                              mt={4}
                            >
                              New
                            </Text>
                          )}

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

            {/* Status Section */}
            <Select
              label="Status"
              placeholder="Select status"
              data={statusOptions}
              size="md"
              {...form.getInputProps("status")}
            />

            {/* Submit Button */}
            <Button
              type="submit"
              fullWidth
              size="lg"
              color="indigo"
              radius="md"
              mt="xl"
              fw={700}
              loading={isEditing}
            >
              Update Product
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
