import { MantineProvider } from "@mantine/core";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { theme } from "./theme/theme";
import { NavBar } from "../widgets/NavBar";
import { Home } from "../pages/Home";
import { Stats } from "../pages/Stats";
import { About } from "../pages/About";
import { Channel } from "../pages/Channel";
import "@mantine/core/styles.css";

function App() {
  return (
    <BrowserRouter>
      <MantineProvider theme={theme}>
        <NavBar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/about" element={<About />} />
            <Route path="/channel/:id" element={<Channel />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </MantineProvider>
    </BrowserRouter>
  );
}

export default App;
