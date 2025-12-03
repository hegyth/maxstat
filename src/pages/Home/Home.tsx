import { useState } from "react";
import {
  Card,
  Container,
  Grid,
  Text,
  Title,
  Button,
  Group,
  TextInput,
} from "@mantine/core";
import { ChannelCard } from "../../entities/Channel";
import classes from "./Home.module.scss";

interface StatCardProps {
  title: string;
  value: string;
}

const StatCard = ({ title, value }: StatCardProps) => {
  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
      className={classes.card}
    >
      <Text size="sm" c="dimmed" fw={500} mb="xs">
        {title}
      </Text>
      <Text size="xl" fw={700} className={classes.value}>
        {value}
      </Text>
    </Card>
  );
};

interface CategoryCardProps {
  emoji: string;
  count: string;
  name: string;
}

const CategoryCard = ({ emoji, count, name }: CategoryCardProps) => {
  return (
    <Card
      shadow="sm"
      padding="md"
      radius="md"
      withBorder
      className={classes.categoryCard}
    >
      <Group gap="sm" align="center">
        <Text size="xl">{emoji}</Text>
        <div style={{ flex: 1 }}>
          <Text size="lg" fw={600} mb={4}>
            {name}
          </Text>
          <Text size="sm" c="dimmed">
            {count}
          </Text>
        </div>
      </Group>
    </Card>
  );
};

export const Home = () => {
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [channelUrl, setChannelUrl] = useState("");

  const handleSubmitChannel = (e: React.FormEvent) => {
    e.preventDefault();
    if (channelUrl.trim()) {
      // Здесь будет логика отправки заявки
      console.log("Отправка заявки на добавление канала:", channelUrl);
      // Можно добавить уведомление об успешной отправке
      setChannelUrl("");
    }
  };

  const stats = [
    { title: "Каналов в базе", value: "14 427" },
    { title: "Публикаций всего", value: "1 588 393" },
    { title: "Новых каналов (24ч)", value: "221" },
    { title: "Новых публикаций (24ч)", value: "13 763" },
  ];

  const categories = [
    { emoji: "📰", count: "5 740", name: "Новости и СМИ" },
    { emoji: "📝", count: "2 755", name: "Блоги" },
    { emoji: "🏛️", count: "1 747", name: "Политика" },
    { emoji: "✈️", count: "1 692", name: "Путешествия" },
    { emoji: "🎓", count: "1 632", name: "Образование" },
    { emoji: "🚀", count: "1 619", name: "Бизнес и стартапы" },
    { emoji: "🎭", count: "1 442", name: "Юмор и развлечения" },
    { emoji: "📖", count: "1 366", name: "Курсы и гайды" },
    { emoji: "👨‍👩‍👧‍👦", count: "1 144", name: "Семья и дети" },
    { emoji: "💻", count: "1 073", name: "Технологии" },
    { emoji: "🔬", count: "1 071", name: "Познавательное" },
    { emoji: "🎬", count: "996", name: "Видео и фильмы" },
    { emoji: "🧠", count: "874", name: "Психология" },
    { emoji: "🎨", count: "831", name: "Искусство" },
    { emoji: "✏️", count: "825", name: "Дизайн" },
    { emoji: "💪", count: "819", name: "Здоровье и фитнес" },
    { emoji: "🍽️", count: "801", name: "Еда и кулинария" },
    { emoji: "👗", count: "782", name: "Мода и красота" },
    { emoji: "💼", count: "756", name: "Карьера" },
    { emoji: "📢", count: "754", name: "Маркетинг, PR, реклама" },
    { emoji: "🛒", count: "739", name: "Продажи" },
    { emoji: "📚", count: "697", name: "Книги" },
    { emoji: "📸", count: "694", name: "Картинки и фото" },
    { emoji: "💰", count: "654", name: "Экономика" },
    { emoji: "🚗", count: "640", name: "Транспорт" },
    { emoji: "⚖️", count: "624", name: "Право" },
    { emoji: "⚽", count: "588", name: "Спорт" },
    { emoji: "🧵", count: "584", name: "Рукоделие" },
    { emoji: "💊", count: "576", name: "Медицина" },
    { emoji: "🎵", count: "563", name: "Музыка" },
    { emoji: "🌱", count: "370", name: "Природа" },
    { emoji: "🏠", count: "359", name: "Интерьер и строительство" },
    { emoji: "⛪", count: "346", name: "Религия" },
    { emoji: "❓", count: "224", name: "Другое" },
    { emoji: "₿", count: "218", name: "Криптовалюты" },
    { emoji: "🎮", count: "208", name: "Игры" },
    { emoji: "💬", count: "155", name: "Цитаты" },
    { emoji: "📱", count: "154", name: "Софт и приложения" },
    { emoji: "🔮", count: "132", name: "Эзотерика" },
    { emoji: "🔤", count: "87", name: "Лингвистика" },
    { emoji: "🔞", count: "77", name: "Для взрослых" },
    { emoji: "🎲", count: "8", name: "Букмекерство" },
  ];

  const displayedCategories = showAllCategories
    ? categories
    : categories.slice(0, 4);

  const channels = [
    {
      id: "1",
      avatar: "https://via.placeholder.com/64",
      name: "Новостной канал",
      category: "Новости и СМИ",
      description:
        "Актуальные новости и события из мира политики, экономики и общества",
      subscribers: "125 000",
      posts: "1 234",
      maxUrl: "https://maxstats.ru/channel/1",
    },
    {
      id: "2",
      avatar: "https://via.placeholder.com/64",
      name: "Технологический блог",
      category: "Технологии",
      description: "Обзоры новейших технологий, гаджетов и IT-трендов",
      subscribers: "89 500",
      posts: "856",
      maxUrl: "https://maxstats.ru/channel/2",
    },
    {
      id: "3",
      avatar: "https://via.placeholder.com/64",
      name: "Путешествия по миру",
      category: "Путешествия",
      description: "Интересные места, маршруты и советы для путешественников",
      subscribers: "67 200",
      posts: "432",
      maxUrl: "https://maxstats.ru/channel/3",
    },
    {
      id: "4",
      avatar: "https://via.placeholder.com/64",
      name: "Образовательный канал",
      category: "Образование",
      description: "Полезные уроки, курсы и образовательный контент",
      subscribers: "156 800",
      posts: "2 145",
      maxUrl: "https://maxstats.ru/channel/4",
    },
    {
      id: "5",
      avatar: "https://via.placeholder.com/64",
      name: "Бизнес и стартапы",
      category: "Бизнес и стартапы",
      description: "Истории успеха, бизнес-кейсы и советы для предпринимателей",
      subscribers: "98 300",
      posts: "678",
      maxUrl: "https://maxstats.ru/channel/5",
    },
    {
      id: "6",
      avatar: "https://via.placeholder.com/64",
      name: "Юмор и развлечения",
      category: "Юмор и развлечения",
      description: "Смешные истории, мемы и развлекательный контент",
      subscribers: "234 500",
      posts: "3 456",
      maxUrl: "https://maxstats.ru/channel/6",
    },
  ];

  return (
    <Container size="xl" py="xl">
      <Grid mb="xl">
        {stats.map((stat, index) => (
          <Grid.Col key={index} span={{ base: 12, sm: 6, md: 3 }}>
            <StatCard title={stat.title} value={stat.value} />
          </Grid.Col>
        ))}
      </Grid>

      <div className={classes.categoriesSection}>
        <Group justify="space-between" align="center" mb="lg">
          <Title order={2}>Популярные категории</Title>
        </Group>

        <Grid>
          {displayedCategories.map((category, index) => (
            <Grid.Col
              key={`${category.name}-${index}`}
              span={{ base: 12, sm: 6, md: 4, lg: 3 }}
            >
              <div
                className={classes.categoryWrapper}
                style={{
                  animationDelay: `${index * 0.05}s`,
                }}
              >
                <CategoryCard
                  emoji={category.emoji}
                  count={category.count}
                  name={category.name}
                />
              </div>
            </Grid.Col>
          ))}
        </Grid>

        <Group justify="center" mt="xl">
          <Button
            variant="light"
            size="md"
            onClick={() => setShowAllCategories(!showAllCategories)}
          >
            {showAllCategories ? "Свернуть" : "Показать все категории"}
          </Button>
        </Group>
      </div>

      <div className={classes.channelsSection}>
        <Title order={2} mb="lg">
          Популярные каналы
        </Title>

        <Grid>
          {channels.map((channel) => (
            <Grid.Col key={channel.id} span={{ base: 12, sm: 6, md: 4, lg: 4 }}>
              <ChannelCard
                id={channel.id}
                avatar={channel.avatar}
                name={channel.name}
                category={channel.category}
                description={channel.description}
                subscribers={channel.subscribers}
                posts={channel.posts}
                maxUrl={channel.maxUrl}
              />
            </Grid.Col>
          ))}
        </Grid>
      </div>

      <div className={classes.submitSection}>
        <Card shadow="sm" padding="xl" radius="md" withBorder>
          <Title order={2} mb="md">
            Добавить новый канал
          </Title>
          <Text size="sm" c="dimmed" mb="lg">
            Отправьте ссылку на канал для добавления в базу данных
          </Text>
          <form onSubmit={handleSubmitChannel}>
            <Group gap="md" align="flex-end">
              <TextInput
                placeholder="https://t.me/channel_name"
                label="Ссылка на канал"
                value={channelUrl}
                onChange={(e) => setChannelUrl(e.target.value)}
                style={{ flex: 1 }}
                required
              />
              <Button type="submit" size="md">
                Отправить заявку
              </Button>
            </Group>
          </form>
        </Card>
      </div>
    </Container>
  );
};
