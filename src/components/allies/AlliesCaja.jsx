
import { useState, useEffect } from "react";

import medicinaIcon from "../../assets/Iconos/subsidios.png";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

const normalizeCategory = (value = "") => {
  return value
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
};

function AlliesCaja() {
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
              normalizeCategory("Cajas de Compensación")
          );

          setAllies(filteredAllies);
        } else {
          setAllies([]);
        }
      } catch (error) {
        console.error("Error cargando cajas de compensación:", error);
        setAllies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchConvenios();
  }, []);

  return (
    <section className="allies-prepaid" id="caja">

      <div className="allies-prepaid__container">

        {/* HEADER */}
        <div className="allies-prepaid__header">

          <div className="allies-prepaid__overlay"></div>

          <div className="allies-prepaid__content">

            <div className="allies-prepaid__icon">
              <img
                src={medicinaIcon}
                alt="Cajas de Compensación"
              />
            </div>

            <div>
              <h2 className="allies-prepaid__title">
                Cajas de Compensación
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

export default AlliesCaja;
