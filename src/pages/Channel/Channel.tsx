import { Container, Title, Text, Button, Group } from "@mantine/core";
import { useParams, useNavigate } from "react-router-dom";

export const Channel = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  return (
    <Container size="xl" py="xl">
      <Group mb="lg">
        <Button variant="subtle" onClick={() => navigate(-1)}>
          ← Назад
        </Button>
      </Group>
      <Title order={1} mb="md">
        Аналитика канала
      </Title>
      <Text size="lg" c="dimmed">
        Детальная информация о канале {id}
      </Text>
      <Text size="sm" c="dimmed" mt="md">
        Здесь будет отображаться аналитика по каналу.
      </Text>
    </Container>
  );
};
