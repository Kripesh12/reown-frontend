import { handleError } from "@/hooks/useApiErrorHandler";
import { sellerAuthService } from "@/service";
import {
  Flex,
  Paper,
  Title,
  Text,
  TextInput,
  PasswordInput,
  Button,
  Stack,
  Group,
  Anchor,
  rem,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface SellerSignupFormValues {
  fullName: string;
  email: string;
  password: string;
}

export function SellerSignup() {
  const navigate = useNavigate();

  const form = useForm({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
    },
    validate: {
      fullName: (value) =>
        value.trim().length === 0 ? "Full Name is required" : null,
      email: (value) =>
        /^\S+@\S+\.\S+$/.test(value) ? null : "Invalid email address",
      password: (value) =>
        value.length < 6 ? "Password must be at least 6 characters" : null,
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: sellerAuthService.sellerSignup,
    onSuccess: () => {
      toast.success("User created successfully!");
      navigate("/seller-login");
    },
    onError: handleError,
  });

  function handleSubmit(values: SellerSignupFormValues) {
    mutate(values);
  }

  return (
    <Flex mih="100vh" bg="gray.0" align="center" justify="center" px={30}>
      <Paper
        withBorder
        shadow="sm"
        radius="lg"
        p={{ base: "xl", sm: "2xl" }}
        w={{ base: "120vw", sm: 440 }}
        bg="white"
      >
        <Title order={2} ta="center" mb="xs" c="green.8" fz={rem(26)}>
          Seller Sign Up
        </Title>
        <Text c="gray.6" size="sm" ta="center" mb="md">
          Create your account to get started
        </Text>
        <form autoComplete="on" onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            <TextInput
              label="Full Name"
              placeholder="Your full name"
              withAsterisk
              radius="md"
              size="md"
              autoFocus
              {...form.getInputProps("fullName")}
            />
            <TextInput
              label="Email"
              placeholder="your@email.com"
              withAsterisk
              radius="md"
              size="md"
              {...form.getInputProps("email")}
            />
            <PasswordInput
              label="Password"
              placeholder="Set a password"
              withAsterisk
              radius="md"
              size="md"
              {...form.getInputProps("password")}
            />
          </Stack>
          <Button
            type="submit"
            fullWidth
            radius="md"
            size="md"
            mt="md"
            loading={isPending}
          >
            Sign Up
          </Button>
        </form>
        <Group mt="md" justify="center" gap={4} fz="sm" c="gray.6">
          <span>Already have an account?</span>
          <Anchor
            href="#"
            c="green.7"
            underline="always"
            onClick={() => navigate("/seller-login")}
          >
            Login
          </Anchor>
        </Group>
      </Paper>
    </Flex>
  );
}
