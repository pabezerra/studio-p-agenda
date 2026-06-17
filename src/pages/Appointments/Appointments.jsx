import WeeklyCalendar from "../../components/WeeklyCalendar/WeeklyCalendar";
import "../../components/WeeklyCalendar/WeeklyCalendar.css";
import { Fragment, useEffect, useState } from "react";
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiMessageCircle,
  FiPlus,
  FiXCircle,
} from "react-icons/fi";

import Modal from "../../components/Modal/Modal";
import "./Appointments.css";

const initialAppointments = [
  {
    id: 1,
    date: "2026-06-16",
    time: "09:00",
    client: "Ana Paula",
    service: "Corte",
    professional: "Paula",
    status: "Confirmado",
  },
  {
    id: 2,
    date: "2026-06-16",
    time: "10:30",
    client: "Carla Mendes",
    service: "Mechas",
    professional: "Paula",
    status: "Pendente",
  },
];

const initialFormData = {
  client: "",
  service: "",
  date: "",
  time: "",
  professional: "",
  status: "Pendente",
};

const timeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
];

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

export default function Appointments() {
  const storedClients =
    JSON.parse(localStorage.getItem("@studio-p:clients")) || [];

  const storedServices =
    JSON.parse(localStorage.getItem("@studio-p:services")) || [];

  const storedProfessionals =
    JSON.parse(localStorage.getItem("@studio-p:professionals")) || [];

  const professionals =
    storedProfessionals.length > 0
      ? storedProfessionals
      : [{ id: 1, name: "Paula" }];

  const [appointments, setAppointments] = useState(() => {
    const storedAppointments = localStorage.getItem("@studio-p:appointments");

    return storedAppointments
      ? JSON.parse(storedAppointments)
      : initialAppointments;
  });

  const [formData, setFormData] = useState({
    ...initialFormData,
    professional: professionals[0]?.name || "",
  });

  const [editingAppointment, setEditingAppointment] = useState(null);

  const [appointmentToDelete, setAppointmentToDelete] = useState(null);

  const [modalFormData, setModalFormData] = useState({
    ...initialFormData,
    professional: professionals[0]?.name || "",
  });

  const [selectedDate, setSelectedDate] = useState(getTodayDate());

  useEffect(() => {
    localStorage.setItem(
      "@studio-p:appointments",
      JSON.stringify(appointments)
    );
  }, [appointments]);

  function getInitialFormData() {
    return {
      ...initialFormData,
      professional: professionals[0]?.name || "",
    };
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function handleModalChange(event) {
    const { name, value } = event.target;

    setModalFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function appointmentAlreadyExists(
    date,
    time,
    professional,
    ignoredAppointmentId = null
  ) {
    return appointments.some(
      (appointment) =>
        appointment.date === date &&
        appointment.time === time &&
        appointment.professional === professional &&
        appointment.id !== ignoredAppointmentId
    );
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.client || !formData.service || !formData.date || !formData.time) {
      alert("Preencha cliente, serviço, data e horário.");
      return;
    }

    if (!formData.professional) {
      alert("Cadastre ou selecione uma profissional.");
      return;
    }

    if (
      appointmentAlreadyExists(
        formData.date,
        formData.time,
        formData.professional
      )
    ) {
      alert("Já existe um agendamento para essa profissional nessa data e horário.");
      return;
    }

    const newAppointment = {
      id: crypto.randomUUID(),
      ...formData,
    };

    setAppointments((currentAppointments) => [
      ...currentAppointments,
      newAppointment,
    ]);

    setSelectedDate(formData.date);
    setFormData(getInitialFormData());
  }

  function handleOpenEditModal(appointment) {
    setEditingAppointment(appointment);

    setModalFormData({
      client: appointment.client,
      service: appointment.service,
      date: appointment.date,
      time: appointment.time,
      professional: appointment.professional,
      status: appointment.status,
    });
  }

  function handleCloseEditModal() {
    setEditingAppointment(null);
    setModalFormData(getInitialFormData());
  }

  function handleSaveEdit(event) {
    event.preventDefault();

    if (
      !modalFormData.client ||
      !modalFormData.service ||
      !modalFormData.date ||
      !modalFormData.time
    ) {
      alert("Preencha cliente, serviço, data e horário.");
      return;
    }

    if (!modalFormData.professional) {
      alert("Cadastre ou selecione uma profissional.");
      return;
    }

    if (
      appointmentAlreadyExists(
        modalFormData.date,
        modalFormData.time,
        modalFormData.professional,
        editingAppointment.id
      )
    ) {
      alert("Já existe um agendamento para essa profissional nessa data e horário.");
      return;
    }

    setAppointments((currentAppointments) =>
      currentAppointments.map((appointment) =>
        appointment.id === editingAppointment.id
          ? { ...appointment, ...modalFormData }
          : appointment
      )
    );

    setSelectedDate(modalFormData.date);
    handleCloseEditModal();
  }

  function handleOpenDeleteModal(appointment) {
    setAppointmentToDelete(appointment);
  }

  function handleCloseDeleteModal() {
    setAppointmentToDelete(null);
  }

  function handleConfirmDelete() {
    if (!appointmentToDelete) {
      return;
    }

    setAppointments((currentAppointments) =>
      currentAppointments.filter(
        (appointment) => appointment.id !== appointmentToDelete.id
      )
    );

    setAppointmentToDelete(null);
  }

  function handleStatusChange(appointmentId, newStatus) {
    setAppointments((currentAppointments) =>
      currentAppointments.map((appointment) =>
        appointment.id === appointmentId
          ? { ...appointment, status: newStatus }
          : appointment
      )
    );
  }

  const confirmedAppointments = appointments.filter(
    (appointment) => appointment.status === "Confirmado"
  ).length;

  const pendingAppointments = appointments.filter(
    (appointment) => appointment.status === "Pendente"
  ).length;

  function getClientPhone(clientName) {
    const client = storedClients.find(
      (clientItem) => clientItem.name === clientName
    );

    if (!client) {
      return "";
    }

    return client.phone.replace(/\D/g, "");
  }

  function handleSendWhatsApp(appointment) {
    const phone = getClientPhone(appointment.client);

    if (!phone) {
      alert("Cliente sem telefone cadastrado.");
      return;
    }

    const message = `Olá ${appointment.client}! Seu horário no Studio P Agenda está confirmado.

Data: ${appointment.date}
Horário: ${appointment.time}
Serviço: ${appointment.service}
Profissional: ${appointment.professional}

Aguardamos você! 💖`;

    const whatsappUrl = `https://wa.me/55${phone}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  }

  const filteredAppointmentsByDate = appointments.filter(
    (appointment) => appointment.date === selectedDate
  );

  return (
    <main className="appointments-page">
      <div className="appointments-header">
        <div>
          <h1>Agendamentos</h1>
          <p>Organize os horários e acompanhe os atendimentos do salão.</p>
        </div>
      </div>

      <section className="appointments-summary">
        <div>
          <FiCalendar />
          <span>Total de horários</span>
          <strong>{appointments.length}</strong>
        </div>

        <div>
          <FiClock />
          <span>Próximo horário</span>
          <strong>{appointments[0]?.time || "--:--"}</strong>
        </div>

        <div>
          <FiCheckCircle />
          <span>Confirmados</span>
          <strong>{confirmedAppointments}</strong>
        </div>

        <div>
          <FiXCircle />
          <span>Pendentes</span>
          <strong>{pendingAppointments}</strong>
        </div>
      </section>

      <section className="appointments-content">
        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="form-title">
            <FiPlus />
            <h2>Novo agendamento</h2>
          </div>

          <label>
            Cliente
            <select
              name="client"
              value={formData.client}
              onChange={handleChange}
            >
              <option value="">Selecione uma cliente</option>

              {storedClients.map((client) => (
                <option key={client.id} value={client.name}>
                  {client.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Serviço
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
            >
              <option value="">Selecione um serviço</option>

              {storedServices.map((service) => (
                <option key={service.id} value={service.name}>
                  {service.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Profissional
            <select
              name="professional"
              value={formData.professional}
              onChange={handleChange}
            >
              {professionals.map((professional) => (
                <option key={professional.id} value={professional.name}>
                  {professional.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Data
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </label>

          <label>
            Horário
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
            />
          </label>

          <label>
            Status
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Pendente">Pendente</option>
              <option value="Confirmado">Confirmado</option>
              <option value="Concluído">Concluído</option>
            </select>
          </label>

          <button type="submit">Salvar agendamento</button>
        </form>

        <div className="appointments-list">
          <h2>Agenda do salão</h2>

          {appointments.length === 0 ? (
            <p className="empty-message">Nenhum agendamento cadastrado.</p>
          ) : (
            appointments.map((appointment) => (
              <article className="appointment-card" key={appointment.id}>
                <div>
                  <strong>{appointment.time}</strong>
                  <h3>{appointment.client}</h3>
                  <p>{appointment.service}</p>
                  <small>
                    {appointment.date} • {appointment.professional}
                  </small>
                </div>

                <div className="appointment-actions">
                  <select
                    className={
                      appointment.status === "Confirmado"
                        ? "status confirmed"
                        : appointment.status === "Concluído"
                        ? "status done"
                        : "status pending"
                    }
                    value={appointment.status}
                    onChange={(event) =>
                      handleStatusChange(appointment.id, event.target.value)
                    }
                  >
                    <option value="Pendente">Pendente</option>
                    <option value="Confirmado">Confirmado</option>
                    <option value="Concluído">Concluído</option>
                  </select>

                  <button onClick={() => handleSendWhatsApp(appointment)}>
                    <FiMessageCircle />
                    WhatsApp
                  </button>

                  <button onClick={() => handleOpenEditModal(appointment)}>
                    Editar
                  </button>

                  <button onClick={() => handleOpenDeleteModal(appointment)}>
                    Excluir
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="visual-schedule">
        <div className="visual-schedule__header">
          <div>
            <h2>Agenda visual do dia</h2>
            <p>Escolha uma data para visualizar os horários por profissional.</p>
          </div>

          <label className="visual-schedule__date">
            Data da agenda
            <input
              type="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value)}
            />
          </label>
        </div>

        <div
          className="schedule-grid"
          style={{
            gridTemplateColumns: `90px repeat(${professionals.length}, minmax(180px, 1fr))`,
          }}
        >
          <div className="schedule-grid__corner">Horário</div>

          {professionals.map((professional) => (
            <div className="schedule-grid__professional" key={professional.id}>
              {professional.name}
            </div>
          ))}

          {timeSlots.map((time) => (
            <Fragment key={time}>
              <div className="schedule-grid__time">{time}</div>

              {professionals.map((professional) => {
                const appointment = filteredAppointmentsByDate.find(
                  (item) =>
                    item.time === time &&
                    item.professional === professional.name
                );

                return (
                  <div
                    className="schedule-grid__cell"
                    key={`${time}-${professional.id}`}
                  >
                    {appointment ? (
                      <button
                        className={
                          appointment.status === "Confirmado"
                            ? "schedule-card confirmed"
                            : appointment.status === "Concluído"
                            ? "schedule-card done"
                            : "schedule-card pending"
                        }
                        onClick={() => handleOpenEditModal(appointment)}
                      >
                        <strong>{appointment.client}</strong>
                        <span>{appointment.service}</span>
                      </button>
                    ) : (
                      <span className="schedule-empty">Livre</span>
                    )}
                  </div>
                );
              })}
            </Fragment>
          ))}
        </div>
      </section>

      <WeeklyCalendar
  appointments={appointments}
  onEdit={handleOpenEditModal}
/>

      <Modal
        isOpen={Boolean(editingAppointment)}
        title="Editar agendamento"
        onClose={handleCloseEditModal}
      >
        <form className="modal-form" onSubmit={handleSaveEdit}>
          <label>
            Cliente
            <select
              name="client"
              value={modalFormData.client}
              onChange={handleModalChange}
            >
              <option value="">Selecione uma cliente</option>

              {storedClients.map((client) => (
                <option key={client.id} value={client.name}>
                  {client.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Serviço
            <select
              name="service"
              value={modalFormData.service}
              onChange={handleModalChange}
            >
              <option value="">Selecione um serviço</option>

              {storedServices.map((service) => (
                <option key={service.id} value={service.name}>
                  {service.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Profissional
            <select
              name="professional"
              value={modalFormData.professional}
              onChange={handleModalChange}
            >
              {professionals.map((professional) => (
                <option key={professional.id} value={professional.name}>
                  {professional.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Data
            <input
              type="date"
              name="date"
              value={modalFormData.date}
              onChange={handleModalChange}
            />
          </label>

          <label>
            Horário
            <input
              type="time"
              name="time"
              value={modalFormData.time}
              onChange={handleModalChange}
            />
          </label>

          <label>
            Status
            <select
              name="status"
              value={modalFormData.status}
              onChange={handleModalChange}
            >
              <option value="Pendente">Pendente</option>
              <option value="Confirmado">Confirmado</option>
              <option value="Concluído">Concluído</option>
            </select>
          </label>

          <div className="modal-form__actions">
            <button type="button" onClick={handleCloseEditModal}>
              Cancelar
            </button>

            <button type="submit">Salvar alterações</button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(appointmentToDelete)}
        title="Excluir agendamento"
        onClose={handleCloseDeleteModal}
      >
        <div className="delete-modal">
          <p>
            Tem certeza que deseja excluir o agendamento de{" "}
            <strong>{appointmentToDelete?.client}</strong>?
          </p>

          <div className="modal-form__actions">
            <button type="button" onClick={handleCloseDeleteModal}>
              Cancelar
            </button>

            <button type="button" onClick={handleConfirmDelete}>
              Excluir
            </button>
          </div>
        </div>
      </Modal>
    </main>
  );
}