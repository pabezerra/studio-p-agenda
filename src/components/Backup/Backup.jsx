export default function Backup() {
  function handleExport() {
    const backupData = {
      clients: JSON.parse(
        localStorage.getItem("@studio-p:clients")
      ) || [],

      services: JSON.parse(
        localStorage.getItem("@studio-p:services")
      ) || [],

      appointments: JSON.parse(
        localStorage.getItem("@studio-p:appointments")
      ) || [],

      professionals: JSON.parse(
        localStorage.getItem("@studio-p:professionals")
      ) || [],

      settings: JSON.parse(
        localStorage.getItem("@studio-p:settings")
      ) || {},
    };

    const blob = new Blob(
      [JSON.stringify(backupData, null, 2)],
      {
        type: "application/json",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "studio-p-backup.json";

    link.click();

    URL.revokeObjectURL(url);
  }

  function handleImport(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);

        localStorage.setItem(
          "@studio-p:clients",
          JSON.stringify(data.clients || [])
        );

        localStorage.setItem(
          "@studio-p:services",
          JSON.stringify(data.services || [])
        );

        localStorage.setItem(
          "@studio-p:appointments",
          JSON.stringify(data.appointments || [])
        );

        localStorage.setItem(
          "@studio-p:professionals",
          JSON.stringify(data.professionals || [])
        );

        localStorage.setItem(
          "@studio-p:settings",
          JSON.stringify(data.settings || {})
        );

        alert("Backup restaurado com sucesso!");

        window.location.reload();
      } catch {
        alert("Arquivo inválido.");
      }
    };

    reader.readAsText(file);
  }

  return (
    <section className="backup-card">
      <h2>Backup do Sistema</h2>

      <p>
        Exporte ou importe todos os dados do Studio P.
      </p>

      <div className="backup-actions">
        <button onClick={handleExport}>
          Exportar Backup
        </button>

        <label className="import-button">
          Importar Backup

          <input
            type="file"
            accept=".json"
            onChange={handleImport}
          />
        </label>
      </div>
    </section>
  );
}