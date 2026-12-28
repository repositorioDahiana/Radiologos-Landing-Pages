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

function resolveIconUrl(icono) {
  if (!icono || typeof icono !== "string") return "";
  const raw = icono.trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;

  const normalized = raw.replace(/^\/+/, "");
  if (normalized.startsWith("storage/") || normalized.startsWith("contenido/")) {
    return BACKEND_ORIGIN ? `${BACKEND_ORIGIN}/${normalized}` : `/${normalized}`;
  }

  return BACKEND_ORIGIN
    ? `${BACKEND_ORIGIN}/storage/${normalized}`
    : `/storage/${normalized}`;
}

function PrinciplesSection({ organizacionId = 1 }) {
  const [principles, setPrinciples] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failedIcons, setFailedIcons] = useState({});

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setPrinciples([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const url = `${API_URL}/empresa-principios/${organizacionId}`;

    async function fetchPrinciples() {
      setLoading(true);
      setFailedIcons({});

      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!res.ok) {
          console.error(`Error HTTP empresa-principios (${res.status}):`, url);
          setPrinciples([]);
          return;
        }

        const json = await res.json();
        const list = Array.isArray(json?.datos) ? json.datos : [];
        setPrinciples(list);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en empresa-principios:", error);
          setPrinciples([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPrinciples();

    return () => controller.abort();
  }, [organizacionId]);

  if (!loading && principles.length === 0) {
    return null;
  }

  return (
    <section
      className={`principles ${loading ? "principles--loading" : ""}`}
      aria-busy={loading}
    >
      <div className="principles__container">
        {/* HEADER */}
        <h2 className="principles__title">
          Principios <span className="text-gradient-blue">Corporativos</span>
        </h2>

        <div className="section-line-blue principles__line"></div>

        {/* GRID */}
        {principles.length > 0 ? (
          <div className="principles__grid">
            {principles.map((item, index) => {
              const key = item?.id ?? index;
              const titulo = cleanPlainText(item?.titulo);
              const descripcion = cleanPlainText(item?.descripcion);
              const iconUrl = resolveIconUrl(item?.icono);
              const showIcon = Boolean(iconUrl) && !failedIcons[key];

              return (
                <div className="principle-card" key={key}>
                  {showIcon ? (
                    <div className="principle-card__icon">
                      <img
                        src={iconUrl}
                        alt={titulo || "Principio corporativo"}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedIcons((prev) => ({ ...prev, [key]: true }))
                        }
                      />
                    </div>
                  ) : null}

                  {titulo ? <h3>{titulo}</h3> : null}
                  {descripcion ? <p>{descripcion}</p> : null}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default PrinciplesSection;