import "./WeeklyCalendar.css";

const weekDays = [
  { label: "Seg", date: "2026-06-15" },
  { label: "Ter", date: "2026-06-16" },
  { label: "Qua", date: "2026-06-17" },
  { label: "Qui", date: "2026-06-18" },
  { label: "Sex", date: "2026-06-19" },
  { label: "Sáb", date: "2026-06-20" },
];

const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
];

export default function WeeklyCalendar({ appointments, onEdit }) {
  return (
    <section className="weekly-calendar">
      <div className="weekly-calendar__header">
        <h2>Calendário semanal</h2>
        <p>Visualize os horários distribuídos por dia da semana.</p>
      </div>

      <div className="weekly-calendar__grid">
        <div className="weekly-calendar__corner">Horário</div>

        {weekDays.map((day) => (
          <div className="weekly-calendar__day" key={day.date}>
            <strong>{day.label}</strong>
            <span>{day.date}</span>
          </div>
        ))}

        {timeSlots.map((time) => (
          <>
            <div className="weekly-calendar__time" key={`time-${time}`}>
              {time}
            </div>

            {weekDays.map((day) => {
              const appointment = appointments.find(
                (item) => item.date === day.date && item.time === time
              );

              return (
                <div
                  className="weekly-calendar__cell"
                  key={`${day.date}-${time}`}
                >
                  {appointment ? (
                    <button
                      className={
                        appointment.status === "Confirmado"
                          ? "weekly-card confirmed"
                          : appointment.status === "Concluído"
                          ? "weekly-card done"
                          : "weekly-card pending"
                      }
                      onClick={() => onEdit(appointment)}
                    >
                      <strong>{appointment.client}</strong>
                      <span>{appointment.service}</span>
                      <small>{appointment.professional}</small>
                    </button>
                  ) : (
                    <span className="weekly-empty">Livre</span>
                  )}
                </div>
              );
            })}
          </>
        ))}
      </div>
    </section>
  );
}