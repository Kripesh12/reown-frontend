import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  Table,
  Button,
  Group,
  Avatar,
  Badge,
  ActionIcon,
  Card,
  Text,
  Box,
  Stack,
  Title,
  Modal,
  useMantineTheme,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";

import { MdEdit, MdDelete, MdAdd } from "react-icons/md";

import { useDeleteProduct, useGetMyProducts } from "@/hooks/api";
import type { Category, Product } from "@/types";

import { ProductCardListMobile } from "./components/product-list-mobile";

const ProductPage = () => {
  const { data, isLoading } = useGetMyProducts();
  const { mutate, isPending } = useDeleteProduct();
  const navigate = useNavigate();
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const theme = useMantineTheme();
  const isMobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);

  const handleEdit = (product: Product) => {
    navigate(`/seller-dashboard/edit-product/${product.id}`);
  };

  const handleDelete = (product: Product) => {
    open();
    setSelectedProduct(product);
  };

  function onDelete() {
    if (selectedProduct?.id) {
      mutate(
        { id: selectedProduct.id },
        {
          onSuccess: () => {
            close();
          },
        }
      );
    }
  }

  if (isLoading) {
    return <p>Loading....</p>;
  }
  // edit-product/:productId
  return (
    <Stack>
      {/* Header Section */}
      <Group justify="space-between" mb="md">
        <Title order={2} c="green.7">
          Products
        </Title>
        <NavLink to={"/seller-dashboard/list-product"}>
          <Button
            leftSection={<MdAdd size={18} />}
            variant="filled"
            radius="md"
            size="md"
          >
            List New Product
          </Button>
        </NavLink>
      </Group>

      <Card shadow="sm" p="lg" radius="lg" withBorder bg="gray.0">
        {!isMobile && (
          <Table
            highlightOnHover
            verticalSpacing="md"
            horizontalSpacing="md"
            striped
          >
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Image</Table.Th>
                <Table.Th>Name</Table.Th>
                <Table.Th>Price</Table.Th>
                <Table.Th>Category</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th align="right">Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {data?.map((product: Product) => (
                <Table.Tr key={product.id}>
                  <Table.Td>
                    <Avatar
                      src={product?.images[0]?.imageUrl}
                      size={40}
                      radius="md"
                    />
                  </Table.Td>
                  <Table.Td>
                    <Text fw={500}>{product.title}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text c="green.7" fw={700}>
                      {product.price}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    {product.category.map((category: Category) => (
                      <Badge color="green.8" variant="light" radius="sm">
                        {category.name}
                      </Badge>
                    ))}
                  </Table.Td>
                  <Table.Td>
                    <Badge
                      color={product.status === "active" ? "green" : "gray"}
                      variant="light"
                      radius="sm"
                    >
                      Active
                    </Badge>
                  </Table.Td>
                  <Table.Td align="right">
                    <Group gap="sm" justify="flex-end">
                      <ActionIcon
                        variant="light"
                        color="green"
                        onClick={() => handleEdit(product)}
                        aria-label="Edit"
                        size="lg"
                      >
                        <MdEdit size={18} />
                      </ActionIcon>
                      <ActionIcon
                        variant="light"
                        color="red"
                        onClick={() => handleDelete(product)}
                        aria-label="Delete"
                        size="lg"
                      >
                        <MdDelete size={18} />
                      </ActionIcon>
                    </Group>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        )}

        {isMobile && (
          <ProductCardListMobile
            products={data}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

        {/* Empty state */}
        {data?.length === 0 && (
          <Box ta="center" py="xl">
            <Text c="gray.5" fw={500}>
              No products found.
            </Text>
          </Box>
        )}
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        opened={opened}
        onClose={close}
        title="Delete Product?"
        centered
        size="sm"
      >
        <Stack gap="md">
          <Text>
            Are you sure you want to delete{" "}
            <Text span fw={600} c="red">
              {selectedProduct?.title}
            </Text>
            ?
          </Text>
          <Group justify="flex-end">
            <Button variant="default" onClick={close}>
              Cancel
            </Button>
            <Button
              color="red"
              onClick={onDelete}
              autoFocus
              loading={isPending}
              leftSection={<MdDelete size={16} />}
            >
              Delete
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
  );
};

export default ProductPage;
