
import { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;
const SESION = 1;

const DEFAULT_CONTENT = {
  titulo: "Trabajamos con las",
  titulo_resaltado: "mejores entidades",
  descripcion: `En Radiólogos Asociados contamos con convenios y alianzas con las principales entidades del sector salud en Colombia, facilitando el acceso de nuestros usuarios a servicios de imágenes diagnósticas con altos estándares de calidad.
Si no encuentras tu entidad o tienes dudas sobre la cobertura de tu convenio, te invitamos a comunicarte con nuestros canales de atención, donde nuestro equipo verificará tu afiliación y te brindará la información necesaria para programar tu solicitud.`,
};

function AlliesIntro() {
  const [contenido, setContenido] = useState(DEFAULT_CONTENT);

  // Consultar contenido de la sesión 1 en Laravel
  useEffect(() => {
    const controller = new AbortController();

    const obtenerContenido = async () => {
      try {
        const response = await fetch(
          `${API_URL}/organizaciones/${ORGANIZACION_ID}/convenio-sesiones/${SESION}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("No fue posible consultar la sesión.");
        }

        const result = await response.json();

        if (result.success && result.data) {
          setContenido({
            titulo: result.data.titulo || DEFAULT_CONTENT.titulo,
            titulo_resaltado:
              result.data.titulo_resaltado ||
              DEFAULT_CONTENT.titulo_resaltado,
            descripcion:
              result.data.descripcion || DEFAULT_CONTENT.descripcion,
          });
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(
            "Error al cargar la sesión de convenios:",
            error
          );
        }
      }
    };

    obtenerContenido();

    return () => controller.abort();
  }, []);

  return (
    <section className="allies-intro">
      <div className="allies-intro__container">

        <span className="section-line-blue"></span>

        <h2 className="allies-intro__title">
          {contenido.titulo}{" "}
          {contenido.titulo_resaltado && (
            <span className="text-gradient-blue">
              {contenido.titulo_resaltado}
            </span>
          )}
        </h2>

        <p className="allies-intro__description">
          {contenido.descripcion}
        </p>

        <a
          href="#medicinaprepagada"
          className="btn-base btn-primary-blue allies-intro__button"
        >
          Conocer más
        </a>

      </div>
    </section>
  );
}

export default AlliesIntro;
