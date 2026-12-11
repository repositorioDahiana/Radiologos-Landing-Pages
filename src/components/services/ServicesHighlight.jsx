import { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

function ServicesHighlight() {
  const [services, setServices] = useState([]);
  const [sesion, setSesion] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const obtenerInformacion = async () => {
      try {
        const [responseServicios, responseSesion] = await Promise.all([
          fetch(`${API_URL}/organizaciones/${ORGANIZACION_ID}/servicios`),
          fetch(`${API_URL}/organizaciones/${ORGANIZACION_ID}/servicio-sesion/1`),
        ]);

        if (!responseServicios.ok || !responseSesion.ok) {
          throw new Error("Error al consultar la información de servicios.");
        }

        const [resultadoServicios, resultadoSesion] = await Promise.all([
          responseServicios.json(),
          responseSesion.json(),
        ]);

        if (resultadoServicios.success && Array.isArray(resultadoServicios.data)) {
          setServices(resultadoServicios.data);
        }

        if (resultadoSesion.success) {
          setSesion(resultadoSesion.data);
        }
      } catch (error) {
        console.error("Error cargando los servicios:", error);
      } finally {
        setLoading(false);
      }
    };

    obtenerInformacion();
  }, []);

  return (
    <section className="services-highlight" id="servicios">
      <div className="services-highlight__container">

        {/* HEADER */}
        <div className="services-highlight__header">
          <h2 className="services-highlight__title">
            {sesion?.titulo || ""}
            <span className="text-gradient-blue">
              {" "}{sesion?.titulo_resaltado || ""}
            </span>
          </h2>

          <p className="services-highlight__description">
            {sesion?.descripcion || ""}
          </p>
        </div>

        {/* GRID */}
        <div className="services-highlight__grid">
          {!loading && services.map((item, index) => (
            <article
              key={item.id}
              className="service-card-flip"
            >
              <div className="service-card-flip__inner">

                {/* FRONT */}
                <div
                  className={`service-card service-card--front ${
                    index % 2 === 0 ? "service-card--blue" : ""
                  }`}
                >
                  <div className="service-card__icon">
                    {item.icono && (
                      <img src={item.icono} alt={item.nombre} />
                    )}
                  </div>

                  <div className="service-card__content">
                    <h3>{item.nombre}</h3>
                    <p>{item.descripcion}</p>
                  </div>
                </div>

                {/* BACK */}
                <div className="service-card service-card--back">
                  {item.imagen && (
                    <img src={item.imagen} alt={item.nombre} />
                  )}
                </div>

              </div>
            </article>
          ))}
        </div>

        <br />

        <div className="services-hero__actions">
          <a href="#especialidad" className="btn-base btn-primary-blue">
            Ver más servicios
          </a>
        </div>

      </div>
    </section>
  );
}

export default ServicesHighlight;
