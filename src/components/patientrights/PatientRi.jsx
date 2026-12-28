import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

function PatientRi({ organizacionId = 1 }) {
  const [sesion, setSesion] = useState(null);
  const [derechos, setDerechos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      try {
        const [sesionRes, derechosRes] = await Promise.all([
          fetch(
            `${API_URL}/organizaciones/${organizacionId}/derdeb-sesiones/1`,
            {
              signal: controller.signal,
              headers: { Accept: "application/json" },
            }
          ),
          fetch(`${API_URL}/organizaciones/${organizacionId}/derechos`, {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          }),
        ]);

        if (!sesionRes.ok) {
          throw new Error(`Error HTTP sesión: ${sesionRes.status}`);
        }
        if (!derechosRes.ok) {
          throw new Error(`Error HTTP derechos: ${derechosRes.status}`);
        }

        const sesionJson = await sesionRes.json();
        const derechosJson = await derechosRes.json();

        const firstSesion = Array.isArray(sesionJson?.data)
          ? sesionJson.data[0]
          : null;
        const listDerechos = Array.isArray(derechosJson?.data)
          ? derechosJson.data
          : [];

        setSesion(firstSesion);
        setDerechos(listDerechos);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando sesión y derechos:", error);
          setSesion(null);
          setDerechos([]);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();

    return () => controller.abort();
  }, [organizacionId]);

  return (
    <section
      className={`patient-rights ${loading ? "patient-rights--loading" : ""}`}
      id="derechos"
    >
      <div className="patient-rights__container">
        {/* HEADER */}
        {sesion ? (
          <div className="patient-rights__header">
            <span className="patient-rights__badge">
              Dando cumplimiento a la Ley 1751 del 2015
            </span>

            <h2 className="patient-rights__title">
              {sesion.titulo}
              {sesion.titulo_resaltado ? (
                <>
                  {" "}
                  <span className="text-gradient-blue">
                    {sesion.titulo_resaltado}
                  </span>
                </>
              ) : null}
            </h2>

            <p className="patient-rights__description">{sesion.descripcion}</p>
          </div>
        ) : null}

        {/* GRID */}
        <div className="patient-rights__grid">
          {derechos.map((item) => (
            <div className="patient-rights__card" key={item.id}>
              {item.icono_url ? (
                <div className="patient-rights__icon">
                  <img src={item.icono_url} alt={item.titulo} />
                </div>
              ) : null}

              <div className="patient-rights__content">
                <h3>{item.titulo}</h3>
                <p>{item.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PatientRi;