import { useEffect, useState } from "react";
import { FiEdit, FiTrash2, FiUserPlus } from "react-icons/fi";
import "./Clients.css";

const initialClients = [
  {
    id: 1,
    name: "Ana Paula",
    phone: "(11) 99999-1111",
    service: "Corte",
  },
  {
    id: 2,
    name: "Carla Mendes",
    phone: "(11) 98888-2222",
    service: "Mechas",
  },
];

const initialFormData = {
  name: "",
  phone: "",
  service: "",
};

export default function Clients({ searchQuery = "" }) {
  const [clients, setClients] = useState(() => {
    const storedClients = localStorage.getItem("@studio-p:clients");

    return storedClients ? JSON.parse(storedClients) : initialClients;
  });

  const [formData, setFormData] = useState(initialFormData);
  const [editingClientId, setEditingClientId] = useState(null);

  useEffect(() => {
    localStorage.setItem("@studio-p:clients", JSON.stringify(clients));
  }, [clients]);

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.name || !formData.phone || !formData.service) {
      alert("Preencha todos os campos.");
      return;
    }

    if (editingClientId) {
      setClients((currentClients) =>
        currentClients.map((client) =>
          client.id === editingClientId
            ? { ...client, ...formData }
            : client
        )
      );

      setEditingClientId(null);
      setFormData(initialFormData);
      return;
    }

    const newClient = {
      id:  crypto.randomUUID(),
      ...formData,
    };

    setClients((currentClients) => [...currentClients, newClient]);
    setFormData(initialFormData);
  }

  function handleEdit(client) {
    setEditingClientId(client.id);

    setFormData({
      name: client.name,
      phone: client.phone,
      service: client.service,
    });
  }

  function handleDelete(clientId) {
    setClients((currentClients) =>
      currentClients.filter((client) => client.id !== clientId)
    );

    if (editingClientId === clientId) {
      setEditingClientId(null);
      setFormData(initialFormData);
    }
  }

  function handleCancelEdit() {
    setEditingClientId(null);
    setFormData(initialFormData);
  }

  return (
    <main className="clients-page">
      <div className="clients-header">
        <div>
          <h1>Clientes</h1>
          <p>Cadastre e gerencie os clientes do salão.</p>
        </div>
      </div>

      <section className="clients-content">
        <form className="client-form" onSubmit={handleSubmit}>
          <div className="form-title">
            <FiUserPlus />
            <h2>{editingClientId ? "Editar cliente" : "Novo cliente"}</h2>
          </div>

          <label>
            Nome
            <input
              type="text"
              name="name"
              placeholder="Ex: Ana Paula"
              value={formData.name}
              onChange={handleChange}
            />
          </label>

          <label>
            Telefone
            <input
              type="text"
              name="phone"
              placeholder="Ex: (11) 99999-9999"
              value={formData.phone}
              onChange={handleChange}
            />
          </label>

          <label>
            Serviço de interesse
            <input
              type="text"
              name="service"
              placeholder="Ex: Mechas"
              value={formData.service}
              onChange={handleChange}
            />
          </label>

          <button type="submit">
            {editingClientId ? "Salvar alterações" : "Cadastrar cliente"}
          </button>

          {editingClientId && (
            <button
              type="button"
              className="cancel-button"
              onClick={handleCancelEdit}
            >
              Cancelar edição
            </button>
          )}
        </form>

        <div className="clients-list">
          <h2>Clientes cadastrados</h2>

          {filteredClients.length === 0 ? (
            <p className="empty-message">Nenhum cliente encontrado.</p>
          ) : (
            filteredClients.map((client) => (
              <article className="client-card" key={client.id}>
                <div>
                  <h3>{client.name}</h3>
                  <p>{client.phone}</p>
                  <span>{client.service}</span>
                </div>

                <div className="client-actions">
                  <button onClick={() => handleEdit(client)}>
                    <FiEdit />
                  </button>

                  <button onClick={() => handleDelete(client.id)}>
                    <FiTrash2 />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}