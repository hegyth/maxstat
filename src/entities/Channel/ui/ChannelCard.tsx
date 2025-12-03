import { Card, Avatar, Text, Group, Button, Badge, Stack } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import classes from "./ChannelCard.module.scss";

interface ChannelCardProps {
  id: string;
  avatar: string;
  name: string;
  category: string;
  description: string;
  subscribers: string;
  posts: string;
  maxUrl?: string;
}

export const ChannelCard = ({
  id,
  avatar,
  name,
  category,
  description,
  subscribers,
  posts,
  maxUrl,
}: ChannelCardProps) => {
  const navigate = useNavigate();

  const handleDetailsClick = () => {
    navigate(`/channel/${id}`);
  };

  const handleMaxClick = () => {
    if (maxUrl) {
      window.open(maxUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder className={classes.card}>
      <Stack gap="md">
        <Group gap="md" align="flex-start">
          <Avatar src={avatar} size={64} radius="md" className={classes.avatar} />
          <div style={{ flex: 1 }}>
            <Group gap="xs" mb="xs" align="center">
              <Text size="lg" fw={600} className={classes.name}>
                {name}
              </Text>
              <Badge variant="light" color="blue" size="sm">
                {category}
              </Badge>
            </Group>
            <Text size="sm" c="dimmed" lineClamp={2} className={classes.description}>
              {description}
            </Text>
          </div>
        </Group>

        <Group gap="md" className={classes.stats}>
          <div>
            <Text size="xs" c="dimmed" mb={4}>
              Подписчиков
            </Text>
            <Text size="md" fw={600}>
              {subscribers}
            </Text>
          </div>
          <div>
            <Text size="xs" c="dimmed" mb={4}>
              Публикаций
            </Text>
            <Text size="md" fw={600}>
              {posts}
            </Text>
          </div>
        </Group>

        <Group gap="sm" className={classes.actions}>
          <Button
            variant="light"
            size="sm"
            fullWidth
            onClick={handleDetailsClick}
          >
            Подробнее
          </Button>
          {maxUrl && (
            <Button
              variant="filled"
              color="blue"
              size="sm"
              fullWidth
              onClick={handleMaxClick}
            >
              MAX
            </Button>
          )}
        </Group>
      </Stack>
    </Card>
  );
};

