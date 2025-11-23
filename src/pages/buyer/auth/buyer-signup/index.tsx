import { handleError } from "@/hooks/useApiErrorHandler";
import { buyerAuthService } from "@/service/buyer";
import {
  Anchor,
  Button,
  Center,
  Divider,
  Group,
  Stack,
  Text,
  TextInput,
  Paper,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export default function BuyerSignup() {
  const form = useForm({
    initialValues: {
      email: "",
    },
    validate: {
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Invalid email address",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: buyerAuthService.verifyEmail,
    onSuccess: () => {
      toast.success("Verification email sent successfully");
      form.reset();
    },
    onError: handleError,
  });

  const handleSubmit = (values: typeof form.values) => {
    mutate(values);
  };

  return (
    <Center h="80vh">
      <Paper withBorder shadow="md" radius="lg" p="xl" w={400}>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            {/* Header */}
            <Stack gap={4} align="center">
              <Title order={3} c="green.7">
                Buyer Signup
              </Title>
              <Text size="sm" c="dimmed">
                Create your account to start exploring
              </Text>
            </Stack>

            {/* Inputs */}
            <TextInput
              label="Email"
              placeholder="you@example.com"
              radius="md"
              size="md"
              {...form.getInputProps("email")}
            />

            {/* Action */}
            <Button
              type="submit"
              fullWidth
              color="green.7"
              radius="md"
              size="md"
              loading={isPending}
            >
              Verify Email
            </Button>

            <Divider my="sm" />

            {/* Extra links */}
            <Text size="sm" c="dimmed" ta="center">
              Already have an account?{" "}
              <Anchor href="#" underline="hover">
                Login
              </Anchor>
            </Text>

            <Group justify="space-between" align="center">
              <Anchor href="#" size="sm" c="dimmed" underline="hover">
                Forgot password?
              </Anchor>
              <Text size="sm" c="dimmed">
                Want to sell?{" "}
                <Anchor href="#" underline="hover">
                  Seller Signup
                </Anchor>
              </Text>
            </Group>
          </Stack>
        </form>
      </Paper>
    </Center>
  );
}
