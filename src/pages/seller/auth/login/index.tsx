import {
  TextInput,
  PasswordInput,
  Button,
  Paper,
  Title,
  Stack,
  Group,
  Anchor,
  rem,
  Center,
  Flex,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { sellerAuthService } from "../../../../service/seller/authService";
import { toast } from "sonner";
import { handleError } from "../../../../hooks/useApiErrorHandler";
import { useAuthStore } from "../../../../store/useAuthStore";

interface SellerLoginFormValues {
  email: string;
  password: string;
}

export function SellerLogin() {
  const navigate = useNavigate();
  const { setAccessToken, setIsAuth } = useAuthStore();
  const form = useForm<SellerLoginFormValues>({
    initialValues: { email: "", password: "" },
    validate: {
      email: (value) => (/^\S+@\S+\.\S+$/.test(value) ? null : "Invalid email"),
      password: (value) => (value.length < 6 ? "Minimum 6 characters" : null),
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: sellerAuthService.sellerLogin,
    onSuccess: (data: { access_token: string }) => {
      if (data.access_token) {
        setAccessToken(data?.access_token);
        setIsAuth(true);
      }
      toast.success("Login successful!");
      navigate("/seller-dashboard");
    },
    onError: handleError,
  });

  function handleSubmit(values: SellerLoginFormValues) {
    mutate(values);
  }

  return (
    <Flex
      mih="100vh"
      bg="gray.0"
      display="flex"
      align={"center"}
      justify="center"
    >
      <Center w="100vw" mih="100vh">
        <Paper
          withBorder
          shadow="sm"
          radius="lg"
          p={{ base: "xl", sm: "2xl" }}
          w={{ base: "120vw", sm: 440 }}
          bg="white"
        >
          <Title order={2} mb="md" ta="center" c="green" fz={rem(28)}>
            Seller Login
          </Title>
          <form autoComplete="on" onSubmit={form.onSubmit(handleSubmit)}>
            <Stack gap="md">
              <TextInput
                label="Email"
                placeholder="your@email.com"
                radius="md"
                size="md"
                withAsterisk
                autoFocus
                {...form.getInputProps("email")}
              />
              <PasswordInput
                label="Password"
                placeholder="Your password"
                radius="md"
                size="md"
                withAsterisk
                {...form.getInputProps("password")}
              />
            </Stack>
            <Group justify="space-between" mt="xs" mb="md">
              <Link to={"/seller-forget-password"}>
                <Anchor size="sm" href="#" c="gray.7" underline="always">
                  Forgot password?
                </Anchor>
              </Link>
            </Group>
            <Button
              type="submit"
              fullWidth
              radius="md"
              size="md"
              loading={isPending}
            >
              Login
            </Button>
          </form>
          <Group mt="md" justify="center" gap={4} fz="sm" c="gray.6">
            <span>Don&apos;t have an account?</span>
            <Anchor
              href="#"
              c="indigo.7"
              underline="always"
              onClick={() => navigate("/seller-signup")}
            >
              Sign up
            </Anchor>
          </Group>
        </Paper>
      </Center>
    </Flex>
  );
}
