import {
  Flex,
  Paper,
  Title,
  Text,
  TextInput,
  Button,
  Stack,
  Group,
  Anchor,
  rem,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { Link } from "react-router-dom";

export function ForgotPassword() {
  const form = useForm({
    initialValues: { email: "" },
    validate: {
      email: (value) =>
        /^\S+@\S+\.\S+$/.test(value) ? null : "Invalid email address",
    },
  });

  return (
    <Flex mih="100vh" bg="gray.0" align="center" justify="center">
      <Paper
        withBorder
        shadow="sm"
        radius="lg"
        p={{ base: "xl", sm: "2xl" }}
        w={{ base: "120vw", sm: 440 }}
        bg="white"
      >
        <Title order={2} ta="center" mb="xs" c="indigo.8" fz={rem(26)}>
          Forgot Password
        </Title>
        <Text c="gray.6" size="sm" ta="center" mb="md">
          Enter your email address to receive a password reset link.
        </Text>
        <form
          autoComplete="on"
          onSubmit={form.onSubmit((values) => {
            // Handle password reset (e.g., API call)
            console.log(values);
          })}
        >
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
          </Stack>
          <Button
            type="submit"
            color="indigo"
            fullWidth
            radius="md"
            size="md"
            mt="md"
          >
            Send reset link
          </Button>
        </form>
        <Group mt="md" justify="center" gap={4} fz="sm" c="gray.6">
          <span>Back to</span>
          <Link to={"/seller-login"}>
            <Anchor c="indigo.7">Login</Anchor>
          </Link>
        </Group>
      </Paper>
    </Flex>
  );
}
