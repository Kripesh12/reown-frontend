import { Container, Group, Text, Anchor, Divider } from "@mantine/core";

export function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--mantine-color-dark-7)" }}>
      <Divider color="dark.6" />
      <Container size="xl" py={80}>
        <Group justify="space-between" align="center">
          <Text size="sm" c="gray.4">
            © {new Date().getFullYear()} Reown. All rights reserved.
          </Text>

          <Group gap="xs">
            <Anchor href="/privacy" size="sm" c="gray.3" underline="hover">
              Privacy
            </Anchor>
            <Text size="sm" c="gray.4">
              ·
            </Text>
            <Anchor href="/terms" size="sm" c="gray.3" underline="hover">
              Terms
            </Anchor>
            <Text size="sm" c="gray.4">
              ·
            </Text>
            <Anchor href="/support" size="sm" c="gray.3" underline="hover">
              Support
            </Anchor>
          </Group>
        </Group>
      </Container>
    </footer>
  );
}
