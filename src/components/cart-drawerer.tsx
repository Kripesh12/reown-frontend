// components/cart/CartDrawer.tsx
import {
  Drawer,
  Group,
  Button,
  Text,
  ScrollArea,
  NumberInput,
  Stack,
  Divider,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

type CartItem = {
  id: string;
  title: string;
  price: number;
  quantity: number;
};

type CartDrawerProps = {
  items: CartItem[];
  subtotal: number;
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  opened?: boolean;
  onClose?: () => void;
  currency?: string;
};

export function CartDrawer({
  items,
  subtotal,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  opened,
  onClose,
  currency = "$",
}: CartDrawerProps) {
  const [internalOpened, { close }] = useDisclosure(false);
  const isControlled = typeof opened === "boolean";
  const isOpen = isControlled ? opened : internalOpened;
  const handleClose = isControlled ? onClose ?? (() => {}) : close;

  return (
    <Drawer
      opened={isOpen}
      onClose={handleClose}
      title="Your Cart"
      position="right"
      size="sm"
      keepMounted
    >
      <ScrollArea h="65vh">
        <Stack gap="sm">
          {items.length === 0 ? (
            <Text>No items in cart.</Text>
          ) : (
            items.map((item) => (
              <Stack key={item.id} gap="xs">
                <Group justify="space-between">
                  <Text fw={500}>{item.title}</Text>
                  <Text>
                    {currency}
                    {(item.price * item.quantity).toFixed(2)}
                  </Text>
                </Group>
                <Group justify="space-between">
                  <NumberInput
                    min={1}
                    value={item.quantity}
                    onChange={(val) =>
                      onUpdateQuantity(item.id, Number(val || 1))
                    }
                    clampBehavior="strict"
                    size="sm"
                    allowDecimal={false}
                  />
                  <Button
                    variant="subtle"
                    color="red"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    Remove
                  </Button>
                </Group>
                <Divider />
              </Stack>
            ))
          )}
        </Stack>
      </ScrollArea>
      <Stack gap="sm" mt="md">
        <Group justify="space-between">
          <Text fw={600}>Subtotal</Text>
          <Text fw={700}>
            {currency}
            {subtotal.toFixed(2)}
          </Text>
        </Group>
        <Button fullWidth onClick={onCheckout}>
          Proceed to Checkout
        </Button>
      </Stack>
    </Drawer>
  );
}
