import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import Finance from "./pages/Finance/Finance";
import "./pages/Finance/Finance.css";
import Sidebar from "./components/Sidebar/Sidebar";
import Topbar from "./components/Topbar/Topbar";

import Dashboard from "./pages/Dashboard/Dashboard";
import Clients from "./pages/Clients/Clients";
import Services from "./pages/Services/Services";
import Appointments from "./pages/Appointments/Appointments";
import Settings from "./pages/Settings/Settings";

import "./components/Sidebar/Sidebar.css";
import "./components/Topbar/Topbar.css";
import "./components/Modal/Modal.css";
import "./pages/Dashboard/Dashboard.css";
import "./pages/Clients/Clients.css";
import "./pages/Services/Services.css";
import "./pages/Appointments/Appointments.css";
import "./pages/Settings/Settings.css";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("@studio-p:theme") || "light";
  });

  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem("@studio-p:theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  }

  return (
    <BrowserRouter>
      <ScrollToTop />

      <div className="app-layout">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <div className="app-main">
          <Topbar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onMenuClick={() => setIsSidebarOpen(true)}
            theme={theme}
            toggleTheme={toggleTheme}
          />

          <Routes>
            <Route path="/financeiro" element={<Finance />} />
            <Route path="/" element={<Dashboard />} />
            <Route
              path="/clientes"
              element={<Clients searchQuery={searchQuery} />}
            />
            <Route path="/servicos" element={<Services />} />
            <Route path="/agendamentos" element={<Appointments />} />
            <Route path="/configuracoes" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;