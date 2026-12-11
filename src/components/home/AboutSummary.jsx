import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import experienciaIcon from "../../assets/Iconos/tiempo.png";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

// ==========================================
// CONTADOR ANIMADO
// ==========================================

function Counter({
  end,
  suffix = "",
  duration = 60000,
  startFrom = 0,
  loop = false,
}) {
  const [count, setCount] = useState(startFrom);

  useEffect(() => {
    let start = startFrom;
    let interval;
    let timeout;

    const increment = (end - startFrom) / (duration / 16);

    const runCounter = () => {
      interval = setInterval(() => {
        start += increment;

        if (start >= end) {
          clearInterval(interval);
          setCount(end);

          if (loop) {
            timeout = setTimeout(() => {
              start = startFrom;
              setCount(startFrom);
              runCounter();
            }, 1200);
          }
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
    };

    runCounter();

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [end, duration, startFrom, loop]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

// ==========================================
// COMPONENTE ABOUT SUMMARY
// ==========================================

function AboutSummary() {
  const [estadisticas, setEstadisticas] = useState([]);

  // ==========================================
  // HOME SESION - SESION 2
  // ==========================================

  const [homeSesion, setHomeSesion] = useState({
    titulo: "¿Por Qué",
    titulo_resaltado: "Elegirnos?",
    descripcion:
      "Más de cuatro décadas de compromiso con la excelencia en servicios médicos y diagnóstico.",
  });

  // ==========================================
  // CALCULAR AÑOS DE EXPERIENCIA DESDE 1980
  // ==========================================

  const getExperienceYears = () => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();

    if (currentMonth < 1) {
      return currentYear - 1980 - 1;
    }

    return currentYear - 1980;
  };

  const yearsOfExperience = getExperienceYears();

  // ==========================================
  // CONSUMIR HOME SESION DESDE LARAVEL
  // SESION 2
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    const obtenerHomeSesion = async () => {
      try {
        const baseUrl = API_URL?.replace(/\/$/, "");

        if (!baseUrl) {
          console.warn("No se ha configurado VITE_API_URL");
          return;
        }

        const response = await fetch(
          `${baseUrl}/organizaciones/${ORGANIZACION_ID}/home-sesiones/2`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Error al consultar Home Sesion 2");
        }

        const result = await response.json();

        console.log("HOME SESION 2:", result);

        if (result.success && result.data) {
          setHomeSesion({
            titulo: result.data.titulo || "¿Por Qué",
            titulo_resaltado:
              result.data.titulo_resaltado || "Elegirnos?",
            descripcion:
              result.data.descripcion ||
              "Más de cuatro décadas de compromiso con la excelencia en servicios médicos y diagnóstico.",
          });
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando Home Sesion 2:", error);
        }
      }
    };

    obtenerHomeSesion();

    return () => controller.abort();
  }, []);

  // ==========================================
  // CONSULTAR ESTADISTICAS DEL BACKEND
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchEstadisticas = async () => {
      try {
        const baseUrl = API_URL?.replace(/\/$/, "");

        if (!baseUrl) {
          console.warn("No se ha configurado VITE_API_URL");
          return;
        }

        const response = await fetch(
          `${baseUrl}/home-estadisticas/${ORGANIZACION_ID}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Error al consultar las estadísticas");
        }

        const result = await response.json();

        console.log("HOME ESTADISTICAS:", result);

        if (result.success && Array.isArray(result.data)) {
          setEstadisticas(result.data);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando estadísticas:", error);
        }
      }
    };

    fetchEstadisticas();

    return () => controller.abort();
  }, []);

  // ==========================================
  // TARJETAS DE ESTADISTICAS
  // ==========================================

  const stats = [
    {
      id: "experiencia",
      icon: experienciaIcon,
      end: yearsOfExperience,
      suffix: "+",
      label: "Años de Experiencia",
      iconClass: "about-summary__icon-box--blue",
    },

    ...estadisticas.map((item) => {
      const valor = String(item.valor ?? "");
      const numero = Number(valor.replace(/[^\d.-]/g, "")) || 0;
      const sufijo = valor.match(/[^\d.-]+$/)?.[0] || "";

      return {
        id: item.id,
        icon: item.icono_url,
        end: numero,
        suffix: sufijo,
        label: item.titulo,
        iconClass: "about-summary__icon-box--blue",
      };
    }),
  ];

  // ==========================================
  // VISTA
  // ==========================================

  return (
    <section className="about-summary">
      <div className="about-summary__container">

        {/* ENCABEZADO */}

        <div className="about-summary__header">

          <h2 className="about-summary__title">
            {homeSesion.titulo}{" "}
            <span>{homeSesion.titulo_resaltado}</span>
          </h2>

          <p className="about-summary__description">
            {homeSesion.descripcion}
          </p>

          <div className="about-summary__line"></div>

        </div>

        {/* TARJETAS DE ESTADISTICAS */}

        <div className="about-summary__grid">

          {stats.map((item) => (

            <article
              key={item.id}
              className="about-summary__card"
            >

              <div
                className={`about-summary__icon-box ${item.iconClass}`}
              >
                {item.icon && (
                  <img
                    src={item.icon}
                    alt={item.label}
                    className="about-summary__icon"
                  />
                )}
              </div>

              <div className="about-summary__card-content">

                <h3 className="about-summary__number">
                  <Counter
                    end={item.end}
                    suffix={item.suffix}
                    startFrom={0}
                    duration={2000}
                  />
                </h3>

                <p className="about-summary__label">
                  {item.label}
                </p>

              </div>

            </article>

          ))}

        </div>

        {/* MENSAJE DESTACADO */}

        <div className="about-summary__highlight">

          <span className="about-summary__dot"></span>

          <p>
            Más de <strong>500,000 pacientes</strong> han confiado en nosotros
            para su diagnóstico médico.
          </p>

        </div>

        {/* BOTON */}

        <div className="about-summary__actions">

          <Link
            to="/about"
            className="about-summary__button"
          >
            Conoce más de nosotros
          </Link>

        </div>

      </div>
    </section>
  );
}

export default AboutSummary;

