import { Modal, Stack, Text, Button, Group, ThemeIcon } from "@mantine/core";
import { useLogoutModalStore } from "@/store/useModalStore";
import { useBuyerAuthStore } from "@/store/useBuyerAuthStore";
import { toast } from "sonner";
import { MdLogout } from "react-icons/md";

export function BuyerLogoutModal() {
  const { isOpen, closeLogoutModal } = useLogoutModalStore();
  const { resetBuyerAuth } = useBuyerAuthStore();

  const handleLogout = () => {
    resetBuyerAuth();
    toast.success("You have been logged out");
    closeLogoutModal();
  };

  return (
    <Modal
      opened={isOpen}
      onClose={closeLogoutModal}
      title={
        <Group justify="center" gap="xs">
          <ThemeIcon variant="light" color="red" size="lg" radius="xl">
            <MdLogout size={20} />
          </ThemeIcon>
          <Text fw={600} size="lg">
            Logout
          </Text>
        </Group>
      }
      centered
      radius="lg"
      padding="xl"
      withCloseButton
      size="sm"
    >
      <Stack gap="sm" align="center">
        <Text ta="center" size="sm" c="dimmed">
          Are you sure you want to log out of your account? You’ll need to log
          in again to access your buyer dashboard.
        </Text>

        <Group justify="center" gap="sm" mt="sm">
          <Button variant="default" onClick={closeLogoutModal}>
            Cancel
          </Button>
          <Button color="red" onClick={handleLogout}>
            Logout
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
