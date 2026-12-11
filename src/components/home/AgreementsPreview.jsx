import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// ==========================================
// CONFIGURACIÓN API LARAVEL
// ==========================================
const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;
const SESION = 6;

function AgreementsPreview() {
  const [convenios, setConvenios] = useState([]);

  // ==========================================
  // ENCABEZADO - SESIÓN 6
  // ==========================================
  const [homeSesion, setHomeSesion] = useState({
    titulo: "Nuestros",
    titulo_resaltado: "Convenios",
    descripcion:
      "Trabajamos con las principales aseguradoras, entidades y empresas del país para brindarte un servicio accesible y de calidad.",
  });

  // ==========================================
  // CONSUMIR ENCABEZADO DESDE LARAVEL
  // ==========================================
  useEffect(() => {
    const controller = new AbortController();

    const obtenerHomeSesion = async () => {
      try {
        const baseUrl = API_URL?.replace(/\/$/, "");

        if (!baseUrl) {
          throw new Error("No se ha configurado VITE_API_URL");
        }

        const response = await fetch(
          `${baseUrl}/organizaciones/${ORGANIZACION_ID}/home-sesiones/${SESION}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Error al consultar la sesión 6");
        }

        const result = await response.json();

        if (result.success && result.data) {
          setHomeSesion({
            titulo: result.data.titulo || "",
            titulo_resaltado: result.data.titulo_resaltado || "",
            descripcion: result.data.descripcion || "",
          });
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(
            "Error cargando encabezado de convenios:",
            error
          );
        }
      }
    };

    obtenerHomeSesion();

    return () => controller.abort();
  }, []);

  // ==========================================
  // CONSUMIR CONVENIOS DESDE LARAVEL
  // ==========================================
  useEffect(() => {
    const controller = new AbortController();

    const fetchConvenios = async () => {
      try {
        const baseUrl = API_URL?.replace(/\/$/, "");

        if (!baseUrl) {
          throw new Error("No se ha configurado VITE_API_URL");
        }

        const response = await fetch(
          `${baseUrl}/convenios/${ORGANIZACION_ID}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Error al consultar los convenios");
        }

        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          setConvenios(result.data);
        } else {
          setConvenios([]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando convenios:", error);
          setConvenios([]);
        }
      }
    };

    fetchConvenios();

    return () => controller.abort();
  }, []);

  // ==========================================
  // RENDERIZADO
  // ==========================================
  return (
    <section className="agreements-preview">
      <div className="agreements-preview__container">

        {/* ENCABEZADO DINÁMICO - SESIÓN 6 */}
        <div className="agreements-preview__header">
          <h2 className="agreements-preview__title">
            {homeSesion.titulo}{" "}
            <span>{homeSesion.titulo_resaltado}</span>
          </h2>

          <div className="agreements-preview__line section-line-blue"></div>

          <p className="agreements-preview__description">
            {homeSesion.descripcion}
          </p>
        </div>

        {/* CARRUSEL HORIZONTAL DE CONVENIOS */}
        {convenios.length > 0 && (
          <div className="agreements-preview__marquee-container">
            <div className="agreements-preview__marquee">
              {[...convenios, ...convenios].map((convenio, index) => (
                <div
                  key={`${convenio.id}-${index}`}
                  className="agreements-preview__ally"
                >
                  {convenio.logo_url && (
                    <img
                      src={convenio.logo_url}
                      alt={convenio.nombre}
                      className="agreements-preview__ally-icon"
                      loading="lazy"
                    />
                  )}

                  <span className="agreements-preview__ally-name">
                    {convenio.nombre}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BOTÓN VER TODOS */}
        <div className="agreements-preview__actions">
          <Link to="/allies" className="btn-base btn-primary-blue">
            Ver todos los convenios
          </Link>
        </div>

      </div>
    </section>
  );
}

export default AgreementsPreview;
