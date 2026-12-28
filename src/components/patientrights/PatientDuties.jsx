import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

function PatientDuties({ organizacionId = 1 }) {
  const [sesion, setSesion] = useState(null);
  const [deberes, setDeberes] = useState([]);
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
        const [sesionRes, deberesRes] = await Promise.all([
          fetch(
            `${API_URL}/organizaciones/${organizacionId}/derdeb-sesiones/2`,
            {
              signal: controller.signal,
              headers: { Accept: "application/json" },
            }
          ),
          fetch(`${API_URL}/organizaciones/${organizacionId}/deberes`, {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          }),
        ]);

        if (!sesionRes.ok) {
          throw new Error(`Error HTTP sesión: ${sesionRes.status}`);
        }
        if (!deberesRes.ok) {
          throw new Error(`Error HTTP deberes: ${deberesRes.status}`);
        }

        const sesionJson = await sesionRes.json();
        const deberesJson = await deberesRes.json();

        const firstSesion = Array.isArray(sesionJson?.data)
          ? sesionJson.data[0]
          : null;
        const listDeberes = Array.isArray(deberesJson?.data)
          ? deberesJson.data
          : [];

        setSesion(firstSesion);
        setDeberes(listDeberes);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando sesión y deberes:", error);
          setSesion(null);
          setDeberes([]);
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
      className={`patient-duties ${loading ? "patient-duties--loading" : ""}`}
      id="deberes"
    >
      <div className="patient-duties__container">
        {sesion ? (
          <>
            <h2 className="patient-duties__title">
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

            <p className="patient-duties__description">{sesion.descripcion}</p>
          </>
        ) : null}

        <div className="patient-duties__grid">
          {deberes.map((item) => (
            <div key={item.id} className="patient-duties__item">
              {item.icono_url ? (
                <div className="patient-duties__icon">
                  <img src={item.icono_url} alt="Deber" />
                </div>
              ) : null}

              <p className="patient-duties__text">{item.descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PatientDuties;