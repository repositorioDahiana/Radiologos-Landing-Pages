
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

function SpecialistsGrid() {
  const [specialists, setSpecialists] = useState([]);
  const [sesion, setSesion] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const cargarInformacion = async () => {
      if (!API_URL) {
        setError("No se encuentra configurada la URL de la API.");
        setLoading(false);
        return;
      }

      const baseUrl = API_URL.replace(/\/+$/, "");

      // Cargar especialistas
      const cargarEspecialistas = async () => {
        try {
          const response = await fetch(
            `${baseUrl}/organizaciones/${ORGANIZACION_ID}/especialistas`,
            { signal: controller.signal }
          );

          if (!response.ok) {
            throw new Error("No fue posible obtener los especialistas.");
          }

          const result = await response.json();

          if (!result.success) {
            throw new Error(
              result.message || "Error al cargar los especialistas."
            );
          }

          setSpecialists(Array.isArray(result.data) ? result.data : []);
        } catch (err) {
          if (err.name !== "AbortError") {
            console.error("Error cargando especialistas:", err);
            setError(err.message);
          }
        }
      };

      // Cargar encabezado de la sesión 1
      const cargarSesion = async () => {
        try {
          const response = await fetch(
            `${baseUrl}/organizaciones/${ORGANIZACION_ID}/especialista-sesion/1`,
            { signal: controller.signal }
          );

          if (!response.ok) {
            throw new Error("No fue posible obtener el encabezado.");
          }

          const result = await response.json();

          if (!result.success) {
            throw new Error(
              result.message || "Error al cargar el encabezado."
            );
          }

          setSesion(result.data);
        } catch (err) {
          if (err.name !== "AbortError") {
            console.error("Error cargando sesión de especialistas:", err);
          }
        }
      };

      try {
        await Promise.all([
          cargarEspecialistas(),
          cargarSesion(),
        ]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    cargarInformacion();

    return () => controller.abort();
  }, []);

  return (
    <section className="specialists-grid" id="equipo">
      <div className="specialists-grid__container">

        {/* HEADER DINÁMICO DESDE LARAVEL */}
        {sesion && (
          <div className="specialists-grid__header">
            <h2 className="specialists-grid__title">
              {sesion.titulo}{" "}
              <span className="text-gradient-blue">
                {sesion.titulo_resaltado}
              </span>
            </h2>

            {sesion.descripcion && (
              <p className="specialists-grid__description">
                {sesion.descripcion}
              </p>
            )}
          </div>
        )}

        {/* ESTADOS DE CARGA */}
        {loading && (
          <div className="specialists-grid__content">
            <p>Cargando especialistas...</p>
          </div>
        )}

        {!loading && error && (
          <div className="specialists-grid__content">
            <p>{error}</p>
          </div>
        )}

        {/* ESPECIALISTAS DESDE LARAVEL */}
        {!loading && !error && (
          <>
            {specialists.length > 0 ? (
              <div className="specialists-grid__content">
                {specialists.map((doc) => (
                  <article
                    key={doc.id}
                    className="specialist-card"
                  >
                    <div className="specialist-card__image">
                      {doc.fotografia && (
                        <img
                          src={doc.fotografia}
                          alt={doc.nombre}
                          loading="lazy"
                        />
                      )}
                    </div>

                    <div className="specialist-card__info">
                      <h3 className="specialist-card__name">
                        {doc.nombre}
                      </h3>

                      {doc.especialidad && (
                        <span className="specialist-card__specialty">
                          {doc.especialidad}
                        </span>
                      )}

                      {doc.descripcion && (
                        <p className="specialist-card__specialty">
                          {doc.descripcion}
                        </p>
                      )}

                      {doc.categoria && (
                        <div className="specialist-card__badge-exp">
                          <span>{doc.categoria}</span>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="specialists-grid__content">
                <p>No hay especialistas registrados actualmente.</p>
              </div>
            )}
          </>
        )}

      </div>
    </section>
  );
}

export default SpecialistsGrid;
