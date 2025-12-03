import { Container, Title, Text } from "@mantine/core";

export const Stats = () => {
  return (
    <Container size="xl" py="xl">
      <Title order={1} mb="md">
        Статистика
      </Title>
      <Text size="lg" c="dimmed">
        Здесь будет отображаться статистика.
      </Text>
    </Container>
  );
};
