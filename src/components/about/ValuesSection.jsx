import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
const STORAGE_URL = API_URL.replace(/\/api$/, "") + "/storage";

const BACKEND_ORIGIN = API_URL.replace(/\/api\/?$/, "");

function resolveIconUrl(icono) {
  if (!icono || typeof icono !== "string") return "";
  const trimmed = icono.trim().replace(/^\/+/, "");
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(icono.trim())) return icono.trim();
  if (trimmed.startsWith("storage/") || trimmed.startsWith("contenido/")) {
    return `${BACKEND_ORIGIN}/${trimmed}`;
  }
  return `${BACKEND_ORIGIN}/storage/${trimmed}`;
}

function ValuesSection({ organizacionId = 1 }) {
  const [banner, setBanner] = useState(null);
  const [values, setValues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setBanner(null);
      setValues([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const inferiorUrl = `${API_URL}/about-inferior/${organizacionId}`;
    const carUrl = `${API_URL}/about-inferior-car/${organizacionId}`;

    async function fetchValuesData() {
      setLoading(true);

      try {
        const res = await fetch(inferiorUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          const json = await res.json();
          const list = Array.isArray(json?.datos) ? json.datos : [];
          setBanner(list[0] ?? null);
        } else {
          console.error(`Error HTTP about-inferior (${res.status}):`, inferiorUrl);
          setBanner(null);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en about-inferior:", error);
          setBanner(null);
        }
      }

      try {
        const res = await fetch(carUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          const json = await res.json();
          const list = Array.isArray(json?.datos) ? json.datos : [];
          setValues(list);
        } else {
          console.error(
            `Error HTTP about-inferior-car (${res.status}):`,
            carUrl
          );
          setValues([]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en about-inferior-car:", error);
          setValues([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchValuesData();

    return () => controller.abort();
  }, [organizacionId]);

  if (!loading && !banner && values.length === 0) {
    return null;
  }

  const backgroundImage = banner?.imagen_fondo ?? "";
  const subtitulo = banner?.subtitulo ?? "";
  const titulo = banner?.titulo ?? "";
  const tituloResaltado =
    banner?.tutlo_resaltado ?? banner?.titulo_resaltado ?? "";

  return (
    <section
      className={`values-section ${loading ? "values-section--loading" : ""}`}
      style={
        backgroundImage
          ? { backgroundImage: `url(${backgroundImage})` }
          : undefined
      }
      aria-busy={loading}
    >
      <div className="values-container">
        {subtitulo ? <span className="values-badge">{subtitulo}</span> : null}

        {(titulo || tituloResaltado) && (
          <h2 className="values-title">
            {titulo}
            {tituloResaltado ? (
              <>
                {" "}
                <span className="text-gradient-blue">{tituloResaltado}</span>
              </>
            ) : null}
          </h2>
        )}

        {values.length > 0 ? (
          <div className="values-grid">
            {values.map((item, index) => {
              const iconUrl = resolveIconUrl(item?.icono);

              return (
                <div className="value-card" key={item?.id ?? index}>
                  {iconUrl ? (
                    <div className="value-icon">
                      <img
                        src={iconUrl}
                        alt={item?.titulo ?? ""}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.closest(".value-icon")?.remove();
                        }}
                      />
                    </div>
                  ) : null}

                  {item?.titulo ? <h3>{item.titulo}</h3> : null}
                  {item?.descripcion ? <p>{item.descripcion}</p> : null}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default ValuesSection;