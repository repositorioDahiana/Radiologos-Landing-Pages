
import { useState, useEffect } from "react";

import medicinaIcon from "../../assets/Iconos/atencionintegral.png";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

// Normalizar categorías para comparar sin problemas de tildes
const normalizeCategory = (value = "") => {
  return value
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
};

function AlliesPols() {
  const [allies, setAllies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConvenios = async () => {
      try {
        const response = await fetch(
          `${API_URL}/convenios/${ORGANIZACION_ID}`
        );

        if (!response.ok) {
          throw new Error("Error al consultar los convenios");
        }

        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          const filteredAllies = result.data.filter(
            (item) =>
              normalizeCategory(item.categoria) ===
              normalizeCategory("Pólizas de Salud")
          );

          setAllies(filteredAllies);
        } else {
          setAllies([]);
        }
      } catch (error) {
        console.error("Error cargando convenios:", error);
        setAllies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchConvenios();
  }, []);

  return (
    <section className="allies-prepaid" id="polizas">
      <div className="allies-prepaid__container">

        {/* HEADER */}
        <div className="allies-prepaid__header">

          <div className="allies-prepaid__overlay"></div>

          <div className="allies-prepaid__content">

            <div className="allies-prepaid__icon">
              <img
                src={medicinaIcon}
                alt="Pólizas de Salud"
              />
            </div>

            <div>
              <h2 className="allies-prepaid__title">
                Pólizas de Salud
              </h2>
            </div>

          </div>
        </div>

        {/* GRID */}
        <div className="allies-prepaid__grid">

          {loading ? (
            <p>Cargando convenios...</p>
          ) : allies.length > 0 ? (

            allies.map((item) => (
              <div
                className="allies-prepaid__card"
                key={item.id}
              >

                <div className="allies-prepaid__card-icon">

                  {item.logo_url && (
                    <img
                      src={item.logo_url}
                      alt={item.nombre}
                      loading="lazy"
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
            ))

          ) : (
            <p>No hay convenios disponibles.</p>
          )}

        </div>

      </div>
    </section>
  );
}

export default AlliesPols;
