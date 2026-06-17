import { NavLink } from "react-router-dom";
import {
  FiCalendar,
  FiDollarSign,
  FiHome,
  FiScissors,
  FiSettings,
  FiUsers,
  FiX,
} from "react-icons/fi";

import logo from "../../assets/logo.png";
import "./Sidebar.css";

const menuItems = [
  { icon: <FiHome />, label: "Dashboard", path: "/" },
  { icon: <FiUsers />, label: "Clientes", path: "/clientes" },
  {
  icon: <FiDollarSign />,
  label: "Financeiro",
  path: "/financeiro",
},
  { icon: <FiScissors />, label: "Serviços", path: "/servicos" },
  { icon: <FiCalendar />, label: "Agendamentos", path: "/agendamentos" },
  { icon: <FiSettings />, label: "Configurações", path: "/configuracoes" },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <aside className={isOpen ? "sidebar sidebar--open" : "sidebar"}>
        <button className="sidebar__close" onClick={onClose}>
          <FiX />
        </button>

        <div className="sidebar__brand">
          <img src={logo} alt="Studio P" />
          <h2>Studio P</h2>
          <span>Agenda</span>
        </div>

        <nav className="sidebar__nav">
          {menuItems.map((item) => (
            <NavLink
              to={item.path}
              key={item.label}
              onClick={onClose}
              className={({ isActive }) =>
                isActive ? "sidebar__link active" : "sidebar__link"
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
    </>
  );
}