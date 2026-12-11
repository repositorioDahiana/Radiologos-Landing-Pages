
import { useState, useEffect } from "react";

import medicinaIcon from "../../assets/Iconos/doctor.png";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

function AlliesPrepaid() {
  const [allies, setAllies] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const obtenerConvenios = async () => {
      try {
        const response = await fetch(
          `${API_URL}/convenios/${ORGANIZACION_ID}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("No fue posible consultar los convenios.");
        }

        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          const conveniosFiltrados = result.data.filter(
            (item) =>
              item.categoria?.trim().toLowerCase() ===
              "medicina prepagada"
          );

          setAllies(conveniosFiltrados);
        } else {
          setAllies([]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error al cargar convenios:", error);
          setAllies([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    };

    obtenerConvenios();

    return () => controller.abort();
  }, []);

  return (
    <section className="allies-prepaid" id="medicinaprepagada">
      <div className="allies-prepaid__container">

        {/* HEADER */}
        <div className="allies-prepaid__header">
          <div className="allies-prepaid__overlay"></div>

          <div className="allies-prepaid__content">
            <div className="allies-prepaid__icon">
              <img
                src={medicinaIcon}
                alt="Medicina Prepagada"
              />
            </div>

            <div>
              <h2 className="allies-prepaid__title">
                Medicina Prepagada
              </h2>
            </div>
          </div>
        </div>

        {/* GRID */}
        <div className="allies-prepaid__grid">
          {allies.map((item) => (
            <div className="allies-prepaid__card" key={item.id}>
              <div className="allies-prepaid__card-icon">
                {item.logo_url && (
                  <img
                    src={item.logo_url}
                    alt={item.nombre}
                  />
                )}
              </div>

              <h3 className="allies-prepaid__card-title">
                {item.nombre}
              </h3>

              <span className="allies-prepaid__status">
                Convenio activo
              </span>
            </div>
          ))}
        </div>

        {!cargando && allies.length === 0 && (
          <p className="allies-prepaid__empty">
            Actualmente no hay convenios de medicina prepagada disponibles.
          </p>
        )}

      </div>
    </section>
  );
}

export default AlliesPrepaid;
