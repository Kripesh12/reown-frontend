import { Link } from "react-router-dom";
import { Button, Container, Text, Title, Group } from "@mantine/core";

export default function NotFoundPage() {
  return (
    <Container
      size="sm"
      style={{
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        minHeight: "100vh",
      }}
    >
      <Title order={1} mb="md" c="blue.7">
        404 – Page Not Found
      </Title>

      <Text c="dimmed" mb="xl">
        Sorry, the page you’re looking for doesn’t exist or has been moved.
      </Text>

      <Group>
        <Button
          component={Link}
          to="/"
          variant="filled"
          color="blue"
          size="md"
          radius="md"
        >
          Go Back Home
        </Button>
      </Group>
    </Container>
  );
}
