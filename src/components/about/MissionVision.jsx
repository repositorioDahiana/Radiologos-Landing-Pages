import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

function normalizeTipo(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function splitParagraphs(html) {
  if (typeof html !== "string") return [];

  return html
    .replace(/<\/p>\s*<p[^>]*>/gi, "\n") // separa cada <p> en una línea nueva
    .replace(/<br\s*\/?>/gi, "\n")       // respeta saltos <br>
    .replace(/<[^>]+>/g, "")             // elimina cualquier otra etiqueta HTML
    .replace(/&nbsp;/gi, " ")            // limpia espacios HTML
    .split(/\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function MissionVision({ organizacionId = 1 }) {
  const [mision, setMision] = useState(null);
  const [vision, setVision] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setMision(null);
      setVision(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const url = `${API_URL}/organizaciones/${organizacionId}/about-mision-valor`;

    async function fetchMissionVision() {
      setLoading(true);
      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!res.ok) {
          console.error(`Error HTTP about-mision-valor (${res.status}):`, url);
          setMision(null);
          setVision(null);
          return;
        }

        const json = await res.json();
        const contenidos = Array.isArray(json?.contenidos)
          ? json.contenidos
          : [];

        const misionItem =
          contenidos.find((item) => normalizeTipo(item?.tipo) === "mision") ??
          null;
        const visionItem =
          contenidos.find((item) => normalizeTipo(item?.tipo) === "vision") ??
          null;

        setMision(misionItem);
        setVision(visionItem);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en about-mision-valor:", error);
          setMision(null);
          setVision(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchMissionVision();

    return () => controller.abort();
  }, [organizacionId]);

  const misionParagraphs = splitParagraphs(mision?.descripcion);
  const visionParagraphs = splitParagraphs(vision?.descripcion);

  if (!loading && !mision && !vision) {
    return null;
  }

  return (
    <section
      className={`mission-vision ${loading ? "mission-vision--loading" : ""}`}
      aria-busy={loading}
    >
      <div className="mission-vision__container">
        {/* Título */}
        <h2 className="mission-vision__title">
          Misión y <span className="text-gradient-blue">Visión</span>
        </h2>

        {/* Cards */}
        <div className="mission-vision__grid">
          {/* MISIÓN */}
          {mision ? (
            <div className="mission-card mission-card--blue">
              <div className="mission-card__header">
                {mision.icono ? (
                  <div className="mission-card__icon">
                    <img
                      src={mision.icono}
                      alt="Misión"
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget
                          .closest(".mission-card__icon")
                          ?.remove();
                      }}
                    />
                  </div>
                ) : null}

                <h3>Misión</h3>
              </div>

              {misionParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          ) : null}

          {/* VISIÓN */}
          {vision ? (
            <div className="mission-card mission-card--soft">
              <div className="mission-card__header">
                {vision.icono ? (
                  <div className="mission-card__icon">
                    <img
                      src={vision.icono}
                      alt="Visión"
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget
                          .closest(".mission-card__icon")
                          ?.remove();
                      }}
                    />
                  </div>
                ) : null}

                <h3>Visión</h3>
              </div>

              {visionParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default MissionVision;