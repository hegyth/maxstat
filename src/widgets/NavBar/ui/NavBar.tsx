import { Container, Group, Text, Tabs } from "@mantine/core";
import { useNavigate, useLocation } from "react-router-dom";
import classes from "./NavBar.module.scss";

export const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveTab = () => {
    if (location.pathname === "/") return "home";
    if (location.pathname === "/stats") return "stats";
    if (location.pathname === "/about") return "about";
    return "home";
  };

  const handleTabChange = (value: string | null) => {
    if (value === "home") navigate("/");
    if (value === "stats") navigate("/stats");
    if (value === "about") navigate("/about");
  };

  return (
    <header className={classes.header}>
      <Container size="xl" className={classes.container}>
        <Group justify="space-between" align="center" h="100%">
          <Text
            size="xl"
            fw={700}
            className={classes.logo}
            onClick={() => navigate("/")}
          >
            MaxStats
          </Text>

          <Tabs
            value={getActiveTab()}
            onChange={handleTabChange}
            className={classes.tabs}
          >
            <Tabs.List>
              <Tabs.Tab value="home">Главная</Tabs.Tab>
              <Tabs.Tab value="stats">Статистика</Tabs.Tab>
              <Tabs.Tab value="about">О проекте</Tabs.Tab>
            </Tabs.List>
          </Tabs>
        </Group>
      </Container>
    </header>
  );
};
