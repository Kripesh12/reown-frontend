import { handleError } from "@/hooks/useApiErrorHandler";
import { buyerAuthService } from "@/service/buyer";
import { useBuyerAuthStore } from "@/store/useBuyerAuthStore";
import { useLoginModalStore } from "@/store/useModalStore";
import {
  Modal,
  Stack,
  Text,
  TextInput,
  PasswordInput,
  Button,
  Divider,
  Group,
  Anchor,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export function BuyerLoginModal() {
  const { isOpen, closeLoginModal } = useLoginModalStore();
  const { setBuyerAccessToken, setBuyerRefreshToken, setIsBuyerAuth } =
    useBuyerAuthStore();

  const form = useForm({
    initialValues: {
      email: "",
      password: "",
    },

    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        value.trim().length < 6
          ? "Password must be at least 6 characters"
          : null,
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: buyerAuthService.buyerLogin,
    onSuccess: (data) => {
      toast.success("Login Successfully");
      setBuyerAccessToken(data?.access_token);
      setBuyerRefreshToken(data?.refresh_roken);
      setIsBuyerAuth(true);
      closeLoginModal();
      console.log(data);
    },
    onError: handleError,
  });

  const handleSubmit = (values: typeof form.values) => {
    mutate(values);
  };

  return (
    <Modal
      opened={isOpen}
      onClose={closeLoginModal}
      title={
        <Text fw={700} size="lg" ta="center">
          Buyer Login
        </Text>
      }
      centered
      radius="lg"
      padding="xl"
      withCloseButton
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <TextInput
            label="Email"
            placeholder="you@example.com"
            radius="md"
            size="md"
            key={form.key("email")}
            {...form.getInputProps("email")}
          />
          <PasswordInput
            label="Password"
            placeholder="Your password"
            radius="md"
            size="md"
            key={form.key("password")}
            {...form.getInputProps("password")}
          />

          <Button
            fullWidth
            color="green.7"
            radius="md"
            size="md"
            type="submit"
            loading={isPending}
          >
            Login
          </Button>

          <Divider my="sm" />

          <Text size="sm" c="dimmed">
            Login as seller?{" "}
            <Anchor href="seller-login" underline="hover">
              Seller Login
            </Anchor>
          </Text>

          <Group justify="space-between" align="center">
            <Anchor href="#" size="sm" c="dimmed" underline="hover">
              Forgot password?
            </Anchor>
            <Text size="sm" c="dimmed">
              Don't have an account?{" "}
              <Anchor href="buyer-signup" underline="hover">
                Sign up
              </Anchor>
            </Text>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
