import { useEffect, useState } from "react";
import pqrsBg from "../../assets/images/PqrVoz.webp";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

const DEFAULT_CONTENT = {
  badge: "Atención al usuario",
  titulo: "Tu voz es importante",
  titulo_resaltado: "para nosotros",
  descripcion:
    "Cada PQRS nos ayuda a mejorar nuestros procesos y brindarte una mejor experiencia. No dudes en contactarnos.",
  imagen_url: pqrsBg,
  telefono: "+576063000000",
  url_cita: "https://appcedira.com/solicitarcita/public/solicitud-examen",
};

function PQRSContact({ organizacionId = 1 }) {
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setContent(DEFAULT_CONTENT);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchContent() {
      setLoading(true);
      try {
        const res = await fetch(
          `${API_URL}/organizaciones/${organizacionId}/pqrs-inferior`,
          {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          }
        );

        if (!res.ok) {
          throw new Error(`Error HTTP PQRS inferior: ${res.status}`);
        }

        const json = await res.json();
        const firstItem = Array.isArray(json?.data) ? json.data[0] : null;

        if (firstItem) {
          const telefonoLimpio = String(
            firstItem.telefono ??
              firstItem.telefono_contacto ??
              DEFAULT_CONTENT.telefono
          ).replace(/[^\d+]/g, "");

          setContent({
            badge: firstItem.badge ?? firstItem.etiqueta ?? DEFAULT_CONTENT.badge,
            titulo: firstItem.titulo ?? DEFAULT_CONTENT.titulo,
            titulo_resaltado:
              firstItem.titulo_resaltado ?? DEFAULT_CONTENT.titulo_resaltado,
            descripcion: firstItem.descripcion ?? DEFAULT_CONTENT.descripcion,
            imagen_url: firstItem.imagen_url || pqrsBg,
            telefono: telefonoLimpio || DEFAULT_CONTENT.telefono,
            url_cita:
              firstItem.url_cita ??
              firstItem.enlace_cita ??
              firstItem.url ??
              DEFAULT_CONTENT.url_cita,
          });
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando PQRS inferior:", error);
          setContent(DEFAULT_CONTENT);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchContent();

    return () => controller.abort();
  }, [organizacionId]);

  return (
    <section
      className={`pqrs-contact ${loading ? "pqrs-contact--loading" : ""}`}
      style={{
        backgroundImage: `url(${content.imagen_url})`,
      }}
    >
      {/* OVERLAY */}
      <div className="pqrs-contact__overlay"></div>

      {/* CONTAINER */}
      <div className="pqrs-contact__container">
        {/* CONTENT */}
        <div className="pqrs-contact__content">
          <span className="pqrs-contact__badge">{content.badge}</span>

          <h2 className="pqrs-contact__title">
            {content.titulo}
            {content.titulo_resaltado ? (
              <>
                {" "}
                <span className="text-gradient-blue">
                  {content.titulo_resaltado}
                </span>
              </>
            ) : null}
          </h2>

          <p className="pqrs-contact__description">{content.descripcion}</p>

          {/* ACTIONS */}
          <div className="pqrs-contact__actions">
            <a
              href={`tel:${content.telefono}`}
              className="btn-base btn-primary-blue"
            >
              Llamar ahora
            </a>

            <a
              href={content.url_cita}
              className="btn-base btn-secondary-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar cita
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PQRSContact;