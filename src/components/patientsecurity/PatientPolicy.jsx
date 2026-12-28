import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

function PatientPolicy({ organizacionId = 1 }) {
  const [sesion, setSesion] = useState(null);
  const [politicas, setPoliticas] = useState([]);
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
        const [sesionRes, politicasRes] = await Promise.all([
          fetch(
            `${API_URL}/organizaciones/${organizacionId}/politica-sesion/2`,
            {
              signal: controller.signal,
              headers: { Accept: "application/json" },
            }
          ),
          fetch(
            `${API_URL}/organizaciones/${organizacionId}/politica-seguridad`,
            {
              signal: controller.signal,
              headers: { Accept: "application/json" },
            }
          ),
        ]);

        if (!sesionRes.ok) {
          throw new Error(`Error HTTP sesión: ${sesionRes.status}`);
        }
        if (!politicasRes.ok) {
          throw new Error(`Error HTTP políticas: ${politicasRes.status}`);
        }

        const sesionJson = await sesionRes.json();
        const politicasJson = await politicasRes.json();

        const firstSesion = Array.isArray(sesionJson?.sesiones)
          ? sesionJson.sesiones[0]
          : null;
        const listPoliticas = Array.isArray(politicasJson?.politicas)
          ? politicasJson.politicas
          : [];

        setSesion(firstSesion);
        setPoliticas(listPoliticas);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(
            "Error cargando sesión y políticas de seguridad:",
            error
          );
          setSesion(null);
          setPoliticas([]);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();

    return () => controller.abort();
  }, [organizacionId]);

  const getTipo = (item) =>
    String(item.tipo ?? item.tipo_tarjeta ?? "").toLowerCase();

  const tarjetaPrincipal =
    politicas.find((item) => getTipo(item) === "tarjeta_principal") ?? null;

  const tarjetasNormales = politicas.filter(
    (item) => getTipo(item) !== "tarjeta_principal"
  );

  return (
    <section
      className={`patient-policy ${loading ? "patient-policy--loading" : ""}`}
      id="cultura-seguridad"
    >
      <div className="patient-policy__container">
        {/* HEADER */}
        {sesion ? (
          <div className="patient-policy__header">
            <h2 className="patient-policy__title">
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

            <p className="patient-policy__description">{sesion.descripcion}</p>
          </div>
        ) : null}

        {/* MAIN CARD */}
        {tarjetaPrincipal ? (
          <div className="patient-policy__main-card">
            <div className="patient-policy__main-top">
              {tarjetaPrincipal.icono_url ? (
                <div className="patient-policy__icon">
                  <img
                    src={tarjetaPrincipal.icono_url}
                    alt={tarjetaPrincipal.titulo}
                  />
                </div>
              ) : null}

              <div>
                <h3>{tarjetaPrincipal.titulo}</h3>
              </div>
            </div>

            <div className="patient-policy__main-content">
              <p>{tarjetaPrincipal.descripcion}</p>
            </div>
          </div>
        ) : null}

        {/* GRID */}
        {tarjetasNormales.length > 0 ? (
          <div className="patient-policy__grid">
            {tarjetasNormales.map((item) => (
              <article className="patient-policy__card" key={item.id}>
                <div className="patient-policy__card-top">
                  {item.icono_url ? (
                    <div className="patient-policy__card-icon">
                      <img src={item.icono_url} alt={item.titulo} />
                    </div>
                  ) : null}

                  <h3>{item.titulo}</h3>
                </div>

                <p>{item.descripcion}</p>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default PatientPolicy;