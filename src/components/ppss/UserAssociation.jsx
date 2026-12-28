import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
const SESION_NUMERO = 2;

function parseJsonIfString(value) {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();

  if (
    trimmed.startsWith("[") ||
    trimmed.startsWith("{") ||
    (trimmed.startsWith('"') && trimmed.endsWith('"'))
  ) {
    try {
      return JSON.parse(trimmed);
    } catch {
      return trimmed.replace(/^"+|"+$/g, "");
    }
  }

  return trimmed;
}

function normalizeTags(item) {
  const raw = parseJsonIfString(
    item?.palabras_clave ??
      item?.palabras_claves ??
      item?.keywords ??
      item?.tags ??
      item?.etiquetas ??
      item?.chips ??
      []
  );

  if (Array.isArray(raw)) {
    return raw
      .map((entry) => {
        const parsed = parseJsonIfString(entry);
        if (typeof parsed === "string") {
          return parsed.replace(/^"+|"+$/g, "").trim();
        }
        return String(
          parsed?.text ?? parsed?.titulo ?? parsed?.nombre ?? parsed?.valor ?? ""
        ).trim();
      })
      .filter(Boolean);
  }

  if (typeof raw === "string") {
    return raw
      .replace(/^"+|"+$/g, "")
      .split(/,|;|\r?\n/)
      .map((t) => t.replace(/^"+|"+$/g, "").trim())
      .filter(Boolean);
  }

  return [];
}

function isHorizontalItem(item) {
  if (!item) return false;
  if (item.es_horizontal === true || item.es_horizontal === 1) return true;

  const variant = String(
    item.tipo ??
      item.tipo_tarjeta ??
      item.estilo ??
      item.formato ??
      item.layout ??
      ""
  )
    .trim()
    .toLowerCase();

  return variant === "tarjeta_horizontal" || variant === "horizontal";
}

function UserAssociation({ organizacionId = 1 }) {
  const [sesion, setSesion] = useState(null);
  const [cards, setCards] = useState([]);
  const [bottomItem, setBottomItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const sesionUrl = `${API_URL}/ppss-sesion/${organizacionId}/${SESION_NUMERO}`;
    const asociacionesUrl = `${API_URL}/ppss-asociaciones/${organizacionId}`;

    async function fetchData() {
      setLoading(true);

      try {
        const sesionRes = await fetch(sesionUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (sesionRes.ok) {
          const sesionJson = await sesionRes.json();
          const listSesiones = sesionJson?.sesiones ?? sesionJson?.data ?? [];
          setSesion(Array.isArray(listSesiones) ? listSesiones[0] ?? null : null);
        } else {
          console.error(`Error HTTP sesión 2 (${sesionRes.status}):`, sesionUrl);
          setSesion(null);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en sesión 2:", error);
          setSesion(null);
        }
      }

      try {
        const asocRes = await fetch(asociacionesUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (asocRes.ok) {
          const asocJson = await asocRes.json();
          const list = Array.isArray(asocJson?.asociaciones)
            ? asocJson.asociaciones
            : Array.isArray(asocJson?.data)
            ? asocJson.data
            : [];

          const horizontal = list.find((item) => isHorizontalItem(item)) ?? null;
          const normalCards = horizontal
            ? list.filter((item) => item.id !== horizontal.id)
            : list;

          setCards(normalCards);
          setBottomItem(horizontal);
        } else {
          console.error(
            `Error HTTP asociaciones (${asocRes.status}):`,
            asociacionesUrl
          );
          setCards([]);
          setBottomItem(null);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en asociaciones:", error);
          setCards([]);
          setBottomItem(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, [organizacionId]);

  const titulo = sesion?.titulo ?? "";
  const tituloResaltado = sesion?.titulo_resaltado ?? "";
  const descripcion = sesion?.descripcion ?? "";
  const bottomTags = bottomItem ? normalizeTags(bottomItem) : [];

  return (
    <section
      className={`user-association ${loading ? "user-association--loading" : ""}`}
      id="asociacion"
      aria-busy={loading}
    >
      <div className="user-association__container">
        {/* HEADER (Sesión 2) */}
        {sesion ? (
          <div className="user-association__header">
            <span className="section-line-blue"></span>

            {(titulo || tituloResaltado) && (
              <h2 className="user-association__title">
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
              <p className="user-association__description">{descripcion}</p>
            ) : null}
          </div>
        ) : null}

        {/* GRID DE TARJETAS NORMALES */}
        {cards.length > 0 ? (
          <div className="user-association__grid">
            {cards.map((item, index) => (
              <div className="user-association__card" key={item?.id ?? index}>
                <div className="user-association__icon-wrapper">
                  {item?.icono_url ? (
                    <div className="user-association__icon-small">
                      <img
                        src={item.icono_url}
                        alt={item?.titulo ?? ""}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ) : null}

                  {item?.titulo ? (
                    <h3 className="user-association__card-title">
                      {item.titulo}
                    </h3>
                  ) : null}
                </div>

                {item?.descripcion ? (
                  <p className="user-association__card-description">
                    {item.descripcion}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        {/* BOTTOM INFO (tarjeta_horizontal + palabras clave) */}
        {bottomItem ? (
          <div className="user-association__bottom">
            <div className="user-association__content">
              {bottomItem?.titulo ? <h3>{bottomItem.titulo}</h3> : null}
              {bottomItem?.descripcion ? <p>{bottomItem.descripcion}</p> : null}

              {bottomTags.length > 0 ? (
                <div className="user-association__tags">
                  {bottomTags.map((tag, tagIndex) => (
                    <span key={tagIndex}>{tag}</span>
                  ))}
                </div>
              ) : null}
            </div>

            {bottomItem?.icono_url ? (
              <div className="user-association__icon">
                <img
                  src={bottomItem.icono_url}
                  alt={bottomItem?.titulo ?? "Asociación de Usuarios"}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default UserAssociation;