import { Center, Group, Text } from "@mantine/core";
import { TbCategory } from "react-icons/tb";

interface EmptyStateProps {
  message?: string;
  icon?: React.ReactNode;
}

export function EmptyState({
  message = "No data found",
  icon = <TbCategory size={20} opacity={0.6} />,
}: EmptyStateProps) {
  return (
    <Center w="100%" py="lg">
      <Group gap={6}>
        {icon}
        <Text size="sm" c="dimmed">
          {message}
        </Text>
      </Group>
    </Center>
  );
}
