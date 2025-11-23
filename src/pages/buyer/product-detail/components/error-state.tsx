import { Alert } from "@mantine/core";
import { FaExclamationTriangle } from "react-icons/fa";

interface ErrorStateProps {
  error: Error | null;
}

export function ErrorState({ error }: ErrorStateProps) {
  return (
    <Alert
      icon={<FaExclamationTriangle />}
      color="red"
      title="Error Loading Product"
      variant="light"
      mb="md"
      radius="lg"
    >
      {error?.message ?? "Failed to load product details"}
    </Alert>
  );
}
