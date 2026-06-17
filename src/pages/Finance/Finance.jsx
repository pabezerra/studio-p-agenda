import {
  FiCalendar,
  FiDollarSign,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import "./Finance.css";

const getStoredData = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const convertPriceToNumber = (price) => {
  if (!price) return 0;

  return Number(
    price.replace("R$", "").replace(".", "").replace(",", ".").trim()
  );
};

const formatCurrency = (value) => {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
};

const months = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

export default function Finance() {
  const services = getStoredData("@studio-p:services");
  const appointments = getStoredData("@studio-p:appointments");

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "Concluído"
  );

  const financialItems = completedAppointments.map((appointment) => {
    const service = services.find(
      (serviceItem) => serviceItem.name === appointment.service
    );

    return {
      id: appointment.id,
      date: appointment.date,
      client: appointment.client,
      service: appointment.service,
      professional: appointment.professional,
      value: convertPriceToNumber(service?.price),
      status: "Pago",
    };
  });

  const totalRevenue = financialItems.reduce(
    (total, item) => total + item.value,
    0
  );

  const averageTicket =
    financialItems.length > 0 ? totalRevenue / financialItems.length : 0;

  const today = new Date().toISOString().split("T")[0];

  const todayRevenue = financialItems
    .filter((item) => item.date === today)
    .reduce((total, item) => total + item.value, 0);

  const monthlyRevenue = months.map((month, index) => {
    const total = financialItems
      .filter((item) => {
        const itemMonth = new Date(item.date).getMonth();
        return itemMonth === index;
      })
      .reduce((sum, item) => sum + item.value, 0);

    return {
      month,
      faturamento: total,
    };
  });

  return (
    <main className="finance-page">
      <div className="finance-header">
        <div>
          <h1>Financeiro</h1>
          <p>Acompanhe o faturamento dos atendimentos concluídos.</p>
        </div>
      </div>

      <section className="finance-cards">
        <article className="finance-card">
          <div className="finance-card__icon">
            <FiDollarSign />
          </div>

          <div>
            <span>Faturamento hoje</span>
            <strong>{formatCurrency(todayRevenue)}</strong>
          </div>
        </article>

        <article className="finance-card">
          <div className="finance-card__icon">
            <FiTrendingUp />
          </div>

          <div>
            <span>Faturamento total</span>
            <strong>{formatCurrency(totalRevenue)}</strong>
          </div>
        </article>

        <article className="finance-card">
          <div className="finance-card__icon">
            <FiCalendar />
          </div>

          <div>
            <span>Atendimentos pagos</span>
            <strong>{financialItems.length}</strong>
          </div>
        </article>

        <article className="finance-card">
          <div className="finance-card__icon">
            <FiUsers />
          </div>

          <div>
            <span>Ticket médio</span>
            <strong>{formatCurrency(averageTicket)}</strong>
          </div>
        </article>
      </section>

      <section className="finance-chart">
        <div className="finance-chart__header">
          <h2>Faturamento por mês</h2>
          <p>Resumo dos atendimentos concluídos ao longo do ano.</p>
        </div>

        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={monthlyRevenue}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value) => formatCurrency(value)}
              labelFormatter={(label) => `Mês: ${label}`}
            />
            <Bar dataKey="faturamento" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </section>

      <section className="finance-history">
        <div className="finance-history__header">
          <h2>Histórico financeiro</h2>
          <p>Somente agendamentos com status concluído entram no financeiro.</p>
        </div>

        <div className="finance-table">
          <div className="finance-table__head">
            <span>Data</span>
            <span>Cliente</span>
            <span>Serviço</span>
            <span>Profissional</span>
            <span>Valor</span>
            <span>Status</span>
          </div>

          {financialItems.length === 0 ? (
            <p className="empty-message">
              Nenhum atendimento concluído ainda.
            </p>
          ) : (
            financialItems.map((item) => (
              <div className="finance-table__row" key={item.id}>
                <span>{item.date}</span>
                <span>{item.client}</span>
                <span>{item.service}</span>
                <span>{item.professional}</span>
                <strong>{formatCurrency(item.value)}</strong>
                <span className="finance-status">{item.status}</span>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}