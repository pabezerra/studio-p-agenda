import { useEffect, useState } from "react";
import { FiEdit, FiScissors, FiTrash2 } from "react-icons/fi";
import "./Services.css";

const initialServices = [
  {
    id: 1,
    name: "Corte",
    duration: "45 min",
    price: "R$ 80",
  },
  {
    id: 2,
    name: "Mechas",
    duration: "3h",
    price: "R$ 350",
  },
  {
    id: 3,
    name: "Escova",
    duration: "40 min",
    price: "R$ 60",
  },
];

const initialFormData = {
  name: "",
  duration: "",
  price: "",
};

export default function Services() {
  const [services, setServices] = useState(() => {
    const storedServices = localStorage.getItem("@studio-p:services");
    return storedServices ? JSON.parse(storedServices) : initialServices;
  });

  const [formData, setFormData] = useState(initialFormData);
  const [editingServiceId, setEditingServiceId] = useState(null);

  useEffect(() => {
    localStorage.setItem("@studio-p:services", JSON.stringify(services));
  }, [services]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.name || !formData.duration || !formData.price) {
      alert("Preencha todos os campos.");
      return;
    }

    if (editingServiceId) {
      setServices((currentServices) =>
        currentServices.map((service) =>
          service.id === editingServiceId
            ? { ...service, ...formData }
            : service
        )
      );

      setEditingServiceId(null);
      setFormData(initialFormData);
      return;
    }

    const newService = {
      id:  crypto.randomUUID(),
      ...formData,
    };

    setServices((currentServices) => [...currentServices, newService]);
    setFormData(initialFormData);
  }

  function handleEdit(service) {
    setEditingServiceId(service.id);

    setFormData({
      name: service.name,
      duration: service.duration,
      price: service.price,
    });
  }

  function handleDelete(serviceId) {
    setServices((currentServices) =>
      currentServices.filter((service) => service.id !== serviceId)
    );

    if (editingServiceId === serviceId) {
      setEditingServiceId(null);
      setFormData(initialFormData);
    }
  }

  function handleCancelEdit() {
    setEditingServiceId(null);
    setFormData(initialFormData);
  }

  return (
    <main className="services-page">
      <div className="services-header">
        <div>
          <h1>Serviços</h1>
          <p>Cadastre os serviços oferecidos pelo salão.</p>
        </div>
      </div>

      <section className="services-content">
        <form className="service-form" onSubmit={handleSubmit}>
          <div className="form-title">
            <FiScissors />
            <h2>{editingServiceId ? "Editar serviço" : "Novo serviço"}</h2>
          </div>

          <label>
            Nome do serviço
            <input
              type="text"
              name="name"
              placeholder="Ex: Corte"
              value={formData.name}
              onChange={handleChange}
            />
          </label>

          <label>
            Duração
            <input
              type="text"
              name="duration"
              placeholder="Ex: 45 min"
              value={formData.duration}
              onChange={handleChange}
            />
          </label>

          <label>
            Valor
            <input
              type="text"
              name="price"
              placeholder="Ex: R$ 80"
              value={formData.price}
              onChange={handleChange}
            />
          </label>

          <button type="submit">
            {editingServiceId ? "Salvar alterações" : "Cadastrar serviço"}
          </button>

          {editingServiceId && (
            <button
              type="button"
              className="cancel-button"
              onClick={handleCancelEdit}
            >
              Cancelar edição
            </button>
          )}
        </form>

        <div className="services-list">
          <h2>Serviços cadastrados</h2>

          {services.map((service) => (
            <article className="service-card" key={service.id}>
              <div>
                <h3>{service.name}</h3>
                <p>Duração: {service.duration}</p>
                <span>{service.price}</span>
              </div>

              <div className="service-actions">
                <button onClick={() => handleEdit(service)}>
                  <FiEdit />
                </button>

                <button onClick={() => handleDelete(service.id)}>
                  <FiTrash2 />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}