import { Grid, Stack, Skeleton } from "@mantine/core";

export function LoadingState() {
  return (
    <Grid gutter="xl">
      <Grid.Col span={{ base: 12, md: 6 }}>
        <Skeleton height={400} radius="lg" />
      </Grid.Col>
      <Grid.Col span={{ base: 12, md: 6 }}>
        <Stack gap="md">
          <Skeleton height={32} radius="sm" />
          <Skeleton height={20} radius="sm" w="70%" />
          <Skeleton height={28} radius="sm" w="40%" />
          <Skeleton height={120} radius="lg" />
          <Skeleton height={40} radius="md" />
        </Stack>
      </Grid.Col>
    </Grid>
  );
}
