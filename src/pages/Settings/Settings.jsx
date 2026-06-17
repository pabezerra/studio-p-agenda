import Backup from "../../components/Backup/Backup";
import { useEffect, useState } from "react";
import {
  FiClock,
  FiPhone,
  FiSave,
  FiScissors,
  FiTrash2,
  FiUser,
  FiUserPlus,
} from "react-icons/fi";

import "./Settings.css";

const initialSettings = {
  salonName: "Studio P Concept",
  phone: "(11) 97476-5855",
  openingHours: "Segunda a Sábado, das 9h às 20h",
  professional: "Paula",
};

const initialProfessionals = [
  {
    id: 1,
    name: "Paula",
  },
];

export default function Settings() {
  const [settings, setSettings] = useState(() => {
    const storedSettings = localStorage.getItem("@studio-p:settings");

    return storedSettings ? JSON.parse(storedSettings) : initialSettings;
  });

  const [professionals, setProfessionals] = useState(() => {
    const storedProfessionals = localStorage.getItem(
      "@studio-p:professionals"
    );

    return storedProfessionals
      ? JSON.parse(storedProfessionals)
      : initialProfessionals;
  });

  const [professionalName, setProfessionalName] = useState("");

  useEffect(() => {
    localStorage.setItem("@studio-p:settings", JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(
      "@studio-p:professionals",
      JSON.stringify(professionals)
    );
  }, [professionals]);

  function handleChange(event) {
    const { name, value } = event.target;

    setSettings((currentSettings) => ({
      ...currentSettings,
      [name]: value,
    }));
  }

  function handleAddProfessional() {
    if (!professionalName.trim()) {
      alert("Digite o nome da profissional.");
      return;
    }

    const professionalAlreadyExists = professionals.some(
      (professional) =>
        professional.name.toLowerCase() === professionalName.toLowerCase()
    );

    if (professionalAlreadyExists) {
      alert("Essa profissional já está cadastrada.");
      return;
    }

    const newProfessional = {
      id:  crypto.randomUUID(),
      name: professionalName.trim(),
    };

    setProfessionals((currentProfessionals) => [
      ...currentProfessionals,
      newProfessional,
    ]);

    setProfessionalName("");
  }

  function handleDeleteProfessional(id) {
    setProfessionals((currentProfessionals) =>
      currentProfessionals.filter((professional) => professional.id !== id)
    );
  }

  return (
    <main className="settings-page">
      <div className="settings-header">
        <h1>Configurações</h1>
        <p>Gerencie as informações principais do salão.</p>
      </div>

      <section className="settings-card">
        <form className="settings-form">
          <label>
            <span>
              <FiScissors />
              Nome do salão
            </span>

            <input
              type="text"
              name="salonName"
              value={settings.salonName}
              onChange={handleChange}
            />
          </label>

          <label>
            <span>
              <FiPhone />
              Telefone
            </span>

            <input
              type="text"
              name="phone"
              value={settings.phone}
              onChange={handleChange}
            />
          </label>

          <label>
            <span>
              <FiClock />
              Horário de funcionamento
            </span>

            <input
              type="text"
              name="openingHours"
              value={settings.openingHours}
              onChange={handleChange}
            />
          </label>

          <label>
            <span>
              <FiUser />
              Profissional responsável
            </span>

            <input
              type="text"
              name="professional"
              value={settings.professional}
              onChange={handleChange}
            />
          </label>

          <button type="button">
            <FiSave />
            Dados salvos automaticamente
          </button>
        </form>

        <div className="settings-preview">
          <h2>{settings.salonName}</h2>
          <p>{settings.phone}</p>
          <p>{settings.openingHours}</p>
          <strong>Profissional: {settings.professional}</strong>
        </div>
      </section>

      <section className="professionals-card">
        <div className="form-title">
          <FiUserPlus />
          <h2>Profissionais</h2>
        </div>

        <div className="professional-form">
          <input
            type="text"
            placeholder="Nome da profissional"
            value={professionalName}
            onChange={(event) => setProfessionalName(event.target.value)}
          />

          <button type="button" onClick={handleAddProfessional}>
            Adicionar
          </button>
        </div>

        <div className="professionals-list">
          {professionals.map((professional) => (
            <div className="professional-item" key={professional.id}>
              <span>{professional.name}</span>

              <button
                type="button"
                onClick={() => handleDeleteProfessional(professional.id)}
              >
                <FiTrash2 />
                Excluir
              </button>
            </div>
          ))}
        </div>
      </section>
      <Backup />
    </main>
  );
}