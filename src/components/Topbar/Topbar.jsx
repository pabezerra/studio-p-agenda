import { FiBell, FiMenu, FiMoon, FiSearch, FiSun } from "react-icons/fi";
import "./Topbar.css";

export default function Topbar({
  searchQuery,
  setSearchQuery,
  onMenuClick,
  theme,
  toggleTheme,
}) {
  return (
    <header className="topbar">
      <button className="topbar__menu" onClick={onMenuClick}>
        <FiMenu />
      </button>

      <div className="topbar__search">
        <FiSearch />
        <input
          type="text"
          placeholder="Buscar cliente..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </div>

      <div className="topbar__user">
        <button className="topbar__theme" onClick={toggleTheme}>
          {theme === "light" ? <FiMoon /> : <FiSun />}
        </button>

        <button className="topbar__notification">
          <FiBell />
        </button>

        <div>
          <strong>Paula</strong>
          <span>Administradora</span>
        </div>
      </div>
    </header>
  );
}