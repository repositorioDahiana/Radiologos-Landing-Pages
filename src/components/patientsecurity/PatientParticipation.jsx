import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

function PatientParticipation({ organizacionId = 1 }) {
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
            `${API_URL}/organizaciones/${organizacionId}/politica-sesion/3`,
            {
              signal: controller.signal,
              headers: { Accept: "application/json" },
            }
          ),
          fetch(
            `${API_URL}/organizaciones/${organizacionId}/politica-participacion`,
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
            "Error cargando sesión y políticas de participación:",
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

  const tarjetasNormales = politicas.filter((item) => {
    const tipo = getTipo(item);
    return tipo !== "tarjeta_principal" && !tipo.includes("horizontal");
  });

  const tarjetasHorizontales = politicas.filter((item) =>
    getTipo(item).includes("horizontal")
  );

  return (
    <section
      className={`patient-participation ${
        loading ? "patient-participation--loading" : ""
      }`}
    >
      <div className="patient-participation__container">
        {/* HEADER */}
        {sesion ? (
          <div className="patient-participation__header">
            <h2 className="patient-participation__title">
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

            <p className="patient-participation__description">
              {sesion.descripcion}
            </p>
          </div>
        ) : null}

        {/* MAIN CARD */}
        {tarjetaPrincipal ? (
          <div className="patient-participation__main-card">
            <div className="patient-participation__main-top">
              {tarjetaPrincipal.icono_url ? (
                <div className="patient-participation__icon">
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

            <div className="patient-participation__content">
              <p>{tarjetaPrincipal.descripcion}</p>
            </div>
          </div>
        ) : null}

        {/* CARDS */}
        {tarjetasNormales.length > 0 ? (
          <div className="patient-participation__grid">
            {tarjetasNormales.map((item) => (
              <article className="patient-participation__card" key={item.id}>
                {item.icono_url ? (
                  <div className="patient-participation__card-icon">
                    <img src={item.icono_url} alt={item.titulo} />
                  </div>
                ) : null}

                <h3>{item.titulo}</h3>

                <p>{item.descripcion}</p>
              </article>
            ))}
          </div>
        ) : null}

        {/* FINAL CARD */}
        {tarjetasHorizontales.map((item) => (
          <div className="patient-participation__highlight" key={item.id}>
            {item.icono_url ? (
              <div className="patient-participation__highlight-icon">
                <img src={item.icono_url} alt={item.titulo} />
              </div>
            ) : null}

            <div className="patient-participation__highlight-content">
              <h3>{item.titulo}</h3>

              <p>{item.descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PatientParticipation;