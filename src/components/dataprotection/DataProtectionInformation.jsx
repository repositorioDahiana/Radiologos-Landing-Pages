import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
const BACKEND_ORIGIN = API_URL.replace(/\/api\/?$/, "");

function cleanPlainText(value) {
  if (typeof value !== "string") return "";
  return value
    .replace(/<\/p>\s*<p[^>]*>/gi, " ")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .trim();
}

function splitParagraphs(value) {
  if (typeof value !== "string") return [];
  const normalized = value
    .replace(/<\/p>\s*<p[^>]*>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ");

  return normalized
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function resolveIconUrl(icono) {
  if (!icono || typeof icono !== "string") return "";
  const raw = icono.trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;

  const normalized = raw.replace(/^\/+/, "");
  if (
    normalized.startsWith("storage/") ||
    normalized.startsWith("contenido/")
  ) {
    return BACKEND_ORIGIN ? `${BACKEND_ORIGIN}/${normalized}` : `/${normalized}`;
  }

  return BACKEND_ORIGIN
    ? `${BACKEND_ORIGIN}/storage/${normalized}`
    : `/storage/${normalized}`;
}

function DataProtectionInformation({ organizacionId = 1 }) {
  const [intro, setIntro] = useState(null);
  const [cards, setCards] = useState([]);
  const [activeCard, setActiveCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [failedIcons, setFailedIcons] = useState({});

  const toggleCard = (id) => {
    setActiveCard((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setIntro(null);
      setCards([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const introUrl = `${API_URL}/organizaciones/${organizacionId}/proteccion-intro`;
    const carUrl = `${API_URL}/organizaciones/${organizacionId}/proteccion-car`;

    async function fetchProtectionData() {
      setLoading(true);
      setFailedIcons({});
      setActiveCard(null);

      try {
        const res = await fetch(introUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          const json = await res.json();
          setIntro(json?.intro ?? null);
        } else if (res.status !== 404) {
          console.error(`Error HTTP proteccion-intro (${res.status}):`, introUrl);
          setIntro(null);
        } else {
          setIntro(null);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en proteccion-intro:", error);
          setIntro(null);
        }
      }

      try {
        const res = await fetch(carUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          const json = await res.json();
          const list = Array.isArray(json?.caracteristicas)
            ? json.caracteristicas
            : [];
          setCards(list);
        } else {
          console.error(`Error HTTP proteccion-car (${res.status}):`, carUrl);
          setCards([]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en proteccion-car:", error);
          setCards([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProtectionData();

    return () => controller.abort();
  }, [organizacionId]);

  const badge = cleanPlainText(intro?.titulo_peque);
  const mainTitle = cleanPlainText(intro?.titulo);
  const mainDescription = cleanPlainText(intro?.descripcion);

  if (!loading && !intro && cards.length === 0) {
    return null;
  }

  return (
    <section
      className={`protection-info ${loading ? "protection-info--loading" : ""}`}
      aria-busy={loading}
    >
      <div className="protection-info__container">
        {/* TITULO Y DESCRIPCIÓN PRINCIPAL ARRIBA */}
        {(badge || mainTitle || mainDescription) && (
          <div className="protection-info__header">
            {badge ? (
              <span className="protection-info__badge">{badge}</span>
            ) : null}

            {mainTitle ? (
              <h2 className="protection-info__main-title">{mainTitle}</h2>
            ) : null}

            {mainDescription ? (
              <p className="protection-info__main-description">
                {mainDescription}
              </p>
            ) : null}
          </div>
        )}

        {/* TARJETAS COLAPSABLES / ACORDEÓN */}
        {cards.length > 0 ? (
          <div className="protection-info__grid">
            {cards.map((sec, index) => {
              const key = sec?.id ?? index;
              const isOpen = activeCard === key;
              const cardTitle = cleanPlainText(sec?.titulo);
              const cardSubtitle = cleanPlainText(sec?.subtitulo);
              const iconUrl = resolveIconUrl(sec?.icono);
              const showIcon = Boolean(iconUrl) && !failedIcons[key];
              const paragraphs = splitParagraphs(sec?.descripcion);

              return (
                <div
                  key={key}
                  className={`protection-card ${
                    isOpen ? "protection-card--open" : ""
                  }`}
                >
                  {/* ENCABEZADO DE LA TARJETA */}
                  <button
                    type="button"
                    className="protection-card__trigger"
                    onClick={() => toggleCard(key)}
                    aria-expanded={isOpen}
                  >
                    <div className="protection-card__left">
                      {showIcon ? (
                        <div className="protection-card__icon-box">
                          <img
                            src={iconUrl}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            onError={() =>
                              setFailedIcons((prev) => ({
                                ...prev,
                                [key]: true,
                              }))
                            }
                          />
                        </div>
                      ) : null}

                      <div className="protection-card__titles">
                        {cardTitle ? <h3>{cardTitle}</h3> : null}
                        {cardSubtitle ? <span>{cardSubtitle}</span> : null}
                      </div>
                    </div>

                    {/* Flechita indicadora */}
                    <div className="protection-card__arrow">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </div>
                  </button>

                  {/* CONTENIDO DESPLEGABLE */}
                  <div className="protection-card__content-wrapper">
                    <div className="protection-card__body">
                      {paragraphs.map((text, pIndex) => (
                        <p key={pIndex}>{text}</p>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default DataProtectionInformation;