"use client";

import { handleError } from "@/hooks/useApiErrorHandler";
import { buyerAuthService } from "@/service/buyer";
import {
  Anchor,
  Button,
  Center,
  Divider,
  Group,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Paper,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

export default function VerifyBuyerSignup() {
  const navigate = useNavigate();
  const { id } = useParams();

  const form = useForm({
    initialValues: {
      fullName: "",
      password: "",
      confirmPassword: "",
    },

    validate: {
      fullName: (value) =>
        value.trim().length === 0 ? "Full name is required" : null,

      password: (value) =>
        value.trim().length < 6
          ? "Password must be at least 6 characters"
          : null,

      confirmPassword: (value, values) =>
        value !== values.password ? "Passwords do not match" : null,
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: buyerAuthService.buyerSignup,
    onSuccess: () => {
      toast.success("Signup successful");
      navigate("/");
    },
    onError: handleError,
  });

  const handleSubmit = (values: typeof form.values) => {
    if (id) {
      mutate({ ...values, token: id });
    }
  };

  return (
    <Center h="80vh">
      <Paper withBorder shadow="md" radius="lg" p="xl" w={400}>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            {/* Header */}
            <Stack gap={4} align="center">
              <Title order={3} c="green.7">
                User Details
              </Title>
              <Text size="sm" c="dimmed">
                Create your account to start exploring
              </Text>
            </Stack>

            {/* Inputs */}
            <TextInput
              label="Full Name"
              placeholder="Your full name"
              radius="md"
              size="md"
              {...form.getInputProps("fullName")}
            />

            <PasswordInput
              label="Password"
              placeholder="Your password"
              radius="md"
              size="md"
              {...form.getInputProps("password")}
            />

            <PasswordInput
              label="Confirm Password"
              placeholder="Re-enter your password"
              radius="md"
              size="md"
              {...form.getInputProps("confirmPassword")}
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
              Sign Up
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
