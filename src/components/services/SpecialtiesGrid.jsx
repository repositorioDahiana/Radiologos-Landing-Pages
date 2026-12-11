import { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

function SpecialtiesGrid() {
  const [specialties, setSpecialties] = useState([]);
  const [servicioSesion, setServicioSesion] = useState(null);

  const [loadingEspecialidades, setLoadingEspecialidades] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const cargarEspecialidades = async () => {
      try {
        const response = await fetch(
          `${API_URL}/organizaciones/${ORGANIZACION_ID}/especialidades`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Error al consultar las especialidades");
        }

        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          setSpecialties(result.data);
        } else {
          setSpecialties([]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando especialidades:", error);
          setSpecialties([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingEspecialidades(false);
        }
      }
    };

    const cargarServicioSesion = async () => {
      try {
        const response = await fetch(
          `${API_URL}/organizaciones/${ORGANIZACION_ID}/servicio-sesion/2`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Error al consultar el servicio de sesión");
        }

        const result = await response.json();

        if (result.success && result.data) {
          setServicioSesion(result.data);
        } else {
          setServicioSesion(null);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando servicio de sesión:", error);
          setServicioSesion(null);
        }
      }
    };

    cargarEspecialidades();
    cargarServicioSesion();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <section className="specialties" id="especialidad">
      <div className="specialties__container">

        {/* HEADER */}
        {servicioSesion && (
          <div className="specialties__header">
            <h2 className="specialties__title">
              {servicioSesion.titulo}{" "}
              <span className="text-gradient-blue">
                {servicioSesion.titulo_resaltado}
              </span>
            </h2>

            <p className="specialties__description">
              {servicioSesion.descripcion}
            </p>
          </div>
        )}

        {/* GRID */}
        <div className="specialties__grid">
          {!loadingEspecialidades &&
            specialties.map((item) => (
              <article key={item.id} className="specialty-card">

                {item.icono_url && (
                  <div className="specialty-card__icon">
                    <img
                      src={item.icono_url}
                      alt={item.titulo}
                      loading="lazy"
                    />
                  </div>
                )}

                <h3>{item.titulo}</h3>

                <p>{item.descripcion}</p>

              </article>
            ))}
        </div>

      </div>
    </section>
  );
}

export default SpecialtiesGrid;
