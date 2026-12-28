import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

function PatientHumanization({ organizacionId = 1 }) {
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
            `${API_URL}/organizaciones/${organizacionId}/politica-sesion/1`,
            {
              signal: controller.signal,
              headers: { Accept: "application/json" },
            }
          ),
          fetch(
            `${API_URL}/organizaciones/${organizacionId}/politica-humanizacion`,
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
            "Error cargando sesión y políticas de humanización:",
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

  const isHorizontal = (item) =>
    String(item.tipo ?? item.tipo_tarjeta ?? "")
      .toLowerCase()
      .includes("horizontal");

  const tarjetasNormales = politicas.filter((item) => !isHorizontal(item));
  const tarjetasHorizontales = politicas.filter((item) => isHorizontal(item));

  return (
    <section
      className={`patient-humanization ${
        loading ? "patient-humanization--loading" : ""
      }`}
      id="humanizacion-servicio"
    >
      <div className="patient-humanization__container">
        {/* HEADER */}
        {sesion ? (
          <div className="patient-humanization__header">
            <h2 className="patient-humanization__title">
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

            <p className="patient-humanization__description">
              {sesion.descripcion}
            </p>
          </div>
        ) : null}

        {/* CARDS */}
        {tarjetasNormales.length > 0 ? (
          <div className="patient-humanization__grid">
            {tarjetasNormales.map((item) => (
              <article className="patient-humanization__card" key={item.id}>
                <div className="patient-humanization__top">
                  {item.icono_url ? (
                    <div className="patient-humanization__icon">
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

        {/* COMMITMENT (TARJETAS HORIZONTALES) */}
        {tarjetasHorizontales.map((item) => (
          <div className="patient-humanization__commitment" key={item.id}>
            <h3>{item.titulo}</h3>
            <p>{item.descripcion}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PatientHumanization;