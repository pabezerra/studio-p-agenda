import { useNavigate } from "react-router-dom";
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiDollarSign,
  FiScissors,
  FiUsers,
} from "react-icons/fi";

const getStoredData = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const formatCurrency = (value) => {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
};

const convertPriceToNumber = (price) => {
  if (!price) {
    return 0;
  }

  return Number(
    price
      .replace("R$", "")
      .replace(".", "")
      .replace(",", ".")
      .trim()
  );
};

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

export default function Dashboard() {
  const navigate = useNavigate();

  const clients = getStoredData("@studio-p:clients");
  const services = getStoredData("@studio-p:services");
  const appointments = getStoredData("@studio-p:appointments");

  const today = getTodayDate();

  const todayAppointments = appointments.filter(
    (appointment) => appointment.date === today
  );

  const confirmedToday = todayAppointments.filter(
    (appointment) => appointment.status === "Confirmado"
  ).length;

  const pendingToday = todayAppointments.filter(
    (appointment) => appointment.status === "Pendente"
  ).length;

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "Concluído"
  );

  const estimatedRevenue = completedAppointments.reduce((total, appointment) => {
    const relatedService = services.find(
      (service) => service.name === appointment.service
    );

    return total + convertPriceToNumber(relatedService?.price);
  }, 0);

  const nextAppointments = appointments
    .filter((appointment) => appointment.date >= today)
    .sort((a, b) => {
      const firstDate = `${a.date} ${a.time}`;
      const secondDate = `${b.date} ${b.time}`;

      return firstDate.localeCompare(secondDate);
    })
    .slice(0, 5);

  const latestClients = [...clients].slice(-4).reverse();

  const summaryCards = [
    {
      title: "Agendamentos hoje",
      value: todayAppointments.length,
      icon: <FiCalendar />,
    },
    {
      title: "Clientes cadastrados",
      value: clients.length,
      icon: <FiUsers />,
    },
    {
      title: "Faturamento concluído",
      value: formatCurrency(estimatedRevenue),
      icon: <FiDollarSign />,
    },
    {
      title: "Serviços ativos",
      value: services.length,
      icon: <FiScissors />,
    },
  ];

  return (
    <main className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Olá, Paula 👋</h1>
          <p>Bem-vinda ao Studio P Agenda</p>
        </div>

        <button
          className="dashboard-button"
          onClick={() => navigate("/agendamentos")}
        >
          Novo agendamento
        </button>
      </div>

      <section className="cards">
        {summaryCards.map((card) => (
          <article className="card" key={card.title}>
            <div className="card-icon">{card.icon}</div>

            <div>
              <h3>{card.title}</h3>
              <span>{card.value}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="quick-actions">
  <button onClick={() => navigate("/clientes")}>
    + Novo cliente
  </button>

  <button onClick={() => navigate("/servicos")}>
    + Novo serviço
  </button>

  <button onClick={() => navigate("/agendamentos")}>
    + Novo agendamento
  </button>

  <button onClick={() => navigate("/financeiro")}>
    Ver financeiro
  </button>
</section>

      <section className="dashboard-grid">
        <div className="dashboard-panel">
          <div className="section-header">
            <div>
              <h2>Próximos agendamentos</h2>
              <p>Os próximos horários registrados no sistema.</p>
            </div>

            <button onClick={() => navigate("/agendamentos")}>
              Ver agenda
            </button>
          </div>

          <div className="appointments-table">
            <div className="table-header">
              <span>Data</span>
              <span>Horário</span>
              <span>Cliente</span>
              <span>Status</span>
            </div>

            {nextAppointments.length === 0 ? (
              <p className="empty-message">Nenhum agendamento futuro.</p>
            ) : (
              nextAppointments.map((appointment) => (
                <div className="table-row" key={appointment.id}>
                  <span>{appointment.date}</span>
                  <span>{appointment.time}</span>
                  <span>{appointment.client}</span>
                  <span
                    className={
                      appointment.status === "Confirmado"
                        ? "status confirmed"
                        : appointment.status === "Concluído"
                        ? "status done"
                        : "status pending"
                    }
                  >
                    {appointment.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <aside className="dashboard-side">
          <div className="mini-card">
            <FiCheckCircle />
            <div>
              <span>Confirmados hoje</span>
              <strong>{confirmedToday}</strong>
            </div>
          </div>

          <div className="mini-card">
            <FiClock />
            <div>
              <span>Pendentes hoje</span>
              <strong>{pendingToday}</strong>
            </div>
          </div>

          <div className="latest-clients">
            <h2>Últimos clientes</h2>

            {latestClients.length === 0 ? (
              <p className="empty-message">Nenhum cliente cadastrado.</p>
            ) : (
              latestClients.map((client) => (
                <div className="latest-client" key={client.id}>
                  <strong>{client.name}</strong>
                  <span>{client.service}</span>
                </div>
              ))
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}