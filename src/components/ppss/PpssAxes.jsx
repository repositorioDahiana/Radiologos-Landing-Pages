import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
const SESION_NUMERO = 1;

function parseJsonIfString(value) {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  if (!trimmed.startsWith("[") && !trimmed.startsWith("{")) return value;

  try {
    return JSON.parse(trimmed);
  } catch {
    return value;
  }
}

function normalizeItems(politica) {
  const raw = parseJsonIfString(
    politica?.descripcion ??
      politica?.items ??
      politica?.actividades ??
      politica?.lineamientos ??
      politica?.contenido ??
      []
  );

  if (Array.isArray(raw)) {
    return raw
      .map((entry) => {
        const parsedEntry = parseJsonIfString(entry);
        if (typeof parsedEntry === "string") return parsedEntry.trim();
        return String(
          parsedEntry?.text ??
            parsedEntry?.titulo ??
            parsedEntry?.descripcion ??
            parsedEntry?.texto ??
            ""
        ).trim();
      })
      .filter(Boolean);
  }

  if (typeof raw === "string") {
    return raw
      .split(/\r?\n|;|•/)
      .map((line) => line.replace(/^[-*]\s*/, "").trim())
      .filter(Boolean);
  }

  return [];
}

function PpssAxes({ organizacionId = 1 }) {
  const [sesion, setSesion] = useState(null);
  const [axes, setAxes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setSesion(null);
      setAxes([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const sesionUrl = `${API_URL}/ppss-sesion/${organizacionId}/${SESION_NUMERO}`;
    const politicasUrl = `${API_URL}/ppss-politicas/${organizacionId}`;

    async function fetchAxesData() {
      setLoading(true);

      try {
        const sesionRes = await fetch(sesionUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (sesionRes.ok) {
          const sesionJson = await sesionRes.json();
          const firstSesion = Array.isArray(sesionJson?.sesiones)
            ? sesionJson.sesiones[0]
            : null;
          setSesion(firstSesion ?? null);
        } else {
          console.error(
            `Error HTTP sesión PPSS (${sesionRes.status}):`,
            sesionUrl
          );
          setSesion(null);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en sesión PPSS:", error);
          setSesion(null);
        }
      }

      try {
        const politicasRes = await fetch(politicasUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (politicasRes.ok) {
          const politicasJson = await politicasRes.json();
          const listPoliticas = Array.isArray(politicasJson?.politicas)
            ? politicasJson.politicas
            : [];

          setAxes(
            listPoliticas.map((axis, index) => ({
              id: axis?.id ?? index,
              title: axis?.titulo ?? axis?.nombre ?? "",
              iconUrl: axis?.icono_url ?? "",
              items: normalizeItems(axis),
            }))
          );
        } else {
          console.error(
            `Error HTTP políticas PPSS (${politicasRes.status}):`,
            politicasUrl
          );
          setAxes([]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en políticas PPSS:", error);
          setAxes([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchAxesData();

    return () => controller.abort();
  }, [organizacionId]);

  const titulo = sesion?.titulo ?? "";
  const tituloResaltado = sesion?.titulo_resaltado ?? "";
  const descripcion = sesion?.descripcion ?? "";

  return (
    <section
      className={`ppss-axes ${loading ? "ppss-axes--loading" : ""}`}
      aria-busy={loading}
    >
      <div className="ppss-axes__container">
        {sesion ? (
          <div className="ppss-axes__header">
            <span className="section-line-blue"></span>

            {(titulo || tituloResaltado) && (
              <h2 className="ppss-axes__title">
                {titulo}
                {tituloResaltado ? (
                  <>
                    {" "}
                    <span className="text-gradient-blue">
                      {tituloResaltado}
                    </span>
                  </>
                ) : null}
              </h2>
            )}

            {descripcion ? (
              <p className="ppss-axes__description">{descripcion}</p>
            ) : null}
          </div>
        ) : null}

        {axes.length > 0 ? (
          <div className="ppss-axes__grid">
            {axes.map((axis, index) => (
              <div className="ppss-axes__card" key={axis.id ?? index}>
                {axis.iconUrl ? (
                  <div className="ppss-axes__icon">
                    <img
                      src={axis.iconUrl}
                      alt={axis.title}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.closest(".ppss-axes__icon")?.remove();
                      }}
                    />
                  </div>
                ) : null}

                {axis.title ? (
                  <h3 className="ppss-axes__card-title">{axis.title}</h3>
                ) : null}

                {axis.items.length > 0 ? (
                  <ul className="ppss-axes__list">
                    {axis.items.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default PpssAxes;