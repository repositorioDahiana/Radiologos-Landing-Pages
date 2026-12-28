import { useEffect, useState } from "react";
import {
  MapPin,
  Clock3,
  BriefcaseBusiness,
  PhoneCall,
  CircleCheck,
} from "lucide-react";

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

function normalizeList(value) {
  if (!value) return [];

  let items = [];
  if (Array.isArray(value)) {
    items = value;
  } else if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        items = Array.isArray(parsed) ? parsed : [trimmed];
      } catch {
        items = [trimmed];
      }
    } else {
      items = [trimmed];
    }
  } else if (typeof value === "object") {
    items = [value];
  }

  return items
    .map((item) => {
      if (typeof item === "string") return cleanPlainText(item);
      if (item && typeof item === "object") {
        const firstValue =
          item.nombre ??
          item.texto ??
          item.label ??
          item.titulo ??
          item.descripcion ??
          item.requisito ??
          item.ciudad ??
          item.turno ??
          Object.values(item).find((v) => typeof v === "string");
        return cleanPlainText(firstValue || "");
      }
      return "";
    })
    .filter(Boolean);
}

function VacanciesSection({ organizacionId = 1, sesion = 2 }) {
  const [headerData, setHeaderData] = useState(null);
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failedIcons, setFailedIcons] = useState({});

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setHeaderData(null);
      setVacancies([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const sesionUrl = `${API_URL}/organizaciones/${organizacionId}/trabajo-sesion/${sesion}`;
    const vacantesUrl = `${API_URL}/organizaciones/${organizacionId}/trabajo-vacantes`;

    async function fetchVacanciesData() {
      setLoading(true);
      setFailedIcons({});

      try {
        const res = await fetch(sesionUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          const json = await res.json();
          setHeaderData(json?.trabajo ?? null);
        } else if (res.status !== 404) {
          console.error(`Error HTTP trabajo-sesion (${res.status}):`, sesionUrl);
          setHeaderData(null);
        } else {
          setHeaderData(null);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en trabajo-sesion:", error);
          setHeaderData(null);
        }
      }

      try {
        const res = await fetch(vacantesUrl, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          const json = await res.json();
          const list = Array.isArray(json?.vacantes) ? json.vacantes : [];
          setVacancies(list);
        } else {
          console.error(
            `Error HTTP trabajo-vacantes (${res.status}):`,
            vacantesUrl
          );
          setVacancies([]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error de red en trabajo-vacantes:", error);
          setVacancies([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchVacanciesData();

    return () => controller.abort();
  }, [organizacionId, sesion]);

  const titulo = cleanPlainText(headerData?.titulo);
  const tituloResaltado = cleanPlainText(headerData?.titulo_resaltado);
  const descripcion = cleanPlainText(headerData?.descripcion);

  if (!loading && !headerData && vacancies.length === 0) {
    return null;
  }

  return (
    <section
      className={`vacancies ${loading ? "vacancies--loading" : ""}`}
      id="vacantes"
      aria-busy={loading}
    >
      <div className="vacancies__container">
        {/* HEADER */}
        <span className="vacancies__badge">Oportunidades disponibles</span>

        {(titulo || tituloResaltado) && (
          <h2 className="vacancies__title">
            {titulo}
            {tituloResaltado ? (
              <>
                {" "}
                <span className="text-gradient-blue">{tituloResaltado}</span>
              </>
            ) : null}
          </h2>
        )}

        {descripcion ? (
          <p className="vacancies__description">{descripcion}</p>
        ) : null}

        {/* GRID */}
        {vacancies.length > 0 ? (
          <div className="vacancies__grid">
            {vacancies.map((vacante, index) => {
              const key = vacante?.id ?? index;
              const cardTitle = cleanPlainText(vacante?.titulo);
              const objetivo = cleanPlainText(vacante?.objetivo_cargo);
              const iconUrl = resolveIconUrl(vacante?.icono);
              const showIcon = Boolean(iconUrl) && !failedIcons[key];

              const ubicaciones = normalizeList(vacante?.ubicacion);
              const perfilItems = normalizeList(vacante?.perfil_requerido);
              const turnos = normalizeList(vacante?.turnos);

              const ubicacionTexto = ubicaciones.join(", ");
              const turnosTexto = turnos.join(" · ");

              return (
                <div className="vacancy-card" key={key}>
                  <div className="vacancy-card__header">
                    {showIcon ? (
                      <div className="vacancy-card__icon">
                        <img
                          src={iconUrl}
                          alt={cardTitle || "Vacante"}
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

                    <div className="vacancy-card__header-info">
                      {cardTitle ? <h3>{cardTitle}</h3> : null}
                      {ubicacionTexto ? (
                        <span
                          className="vacancy-card__city"
                          title={ubicacionTexto}
                        >
                          <MapPin size={15} />
                          {ubicaciones.length > 2
                            ? "Múltiples Sedes"
                            : ubicacionTexto}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {/* OBJETIVO */}
                  {objetivo ? (
                    <div className="vacancy-card__section">
                      <div className="vacancy-card__tag">
                        <PhoneCall size={16} />
                        <span>Objetivo del cargo</span>
                      </div>

                      <p className="vacancy-card__description">{objetivo}</p>
                    </div>
                  ) : null}

                  {/* PERFIL */}
                  {perfilItems.length > 0 ? (
                    <div className="vacancy-card__section">
                      <div className="vacancy-card__tag">
                        <BriefcaseBusiness size={16} />
                        <span>Perfil requerido</span>
                      </div>

                      <ul className="vacancy-card__list">
                        {perfilItems.map((req, reqIndex) => (
                          <li key={reqIndex}>
                            <CircleCheck size={16} />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {/* FOOTER */}
                  {turnosTexto ? (
                    <div className="vacancy-card__footer">
                      <div className="vacancy-card__schedule">
                        <Clock3 size={16} />
                        <span>{turnosTexto}</span>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : null}

        {/* CTA (LLAMADO A LA ACCIÓN) */}
        <div className="vacancies__cta">
          <p>
            ¿No encuentras tu área? Envíanos tu hoja de vida de todas formas.
          </p>
          <a href="#postular" className="btn-base btn-primary-blue">
            Postularme ahora
          </a>
        </div>
      </div>
    </section>
  );
}

export default VacanciesSection;