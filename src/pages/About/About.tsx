import { Container, Title, Text } from "@mantine/core";

export const About = () => {
  return (
    <Container size="xl" py="xl">
      <Title order={1} mb="md">
        О проекте
      </Title>
      <Text size="lg" c="dimmed">
        Информация о проекте MaxStats.
      </Text>
    </Container>
  );
};
