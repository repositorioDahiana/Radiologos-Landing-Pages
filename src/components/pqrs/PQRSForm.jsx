import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

function PQRSForm({ organizacionId = 1 }) {
  const [formInfo, setFormInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_URL) {
      console.warn("Falta VITE_API_URL en el archivo .env");
      setFormInfo(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchFormInfo() {
      setLoading(true);
      try {
        const res = await fetch(
          `${API_URL}/organizaciones/${organizacionId}/pqrs-form`,
          {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          }
        );

        if (!res.ok) {
          throw new Error(`Error HTTP PQRS form: ${res.status}`);
        }

        const json = await res.json();
        const firstItem = Array.isArray(json?.data) ? json.data[0] : null;
        setFormInfo(firstItem);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error cargando información del formulario PQRS:", error);
          setFormInfo(null);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchFormInfo();

    return () => controller.abort();
  }, [organizacionId]);

  const badge =
    formInfo?.titulo_pequeno ??
    formInfo?.["titulo_pequeño"] ??
    formInfo?.badge ??
    formInfo?.etiqueta ??
    "";
  const titulo =
    formInfo?.titulo_principal ?? formInfo?.titulo ?? "";
  const tituloResaltado = formInfo?.titulo_resaltado ?? "";
  const descripcion = formInfo?.descripcion ?? "";
  const textoBoton =
    formInfo?.texto_boton ?? formInfo?.boton_texto ?? "Radicar PQRS";
  const url = (
    formInfo?.url_boton ??
    formInfo?.boton_url ??
    formInfo?.url ??
    formInfo?.url_formulario ??
    formInfo?.formulario_url ??
    formInfo?.enlace ??
    formInfo?.link ??
    ""
  ).trim();

  const buttonStyle = {
    padding: "1.15rem 3rem",
    fontSize: "1.15rem",
    fontWeight: 700,
    borderRadius: "12px",
    minWidth: "260px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.6rem",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    textDecoration: "none",
    border: "none",
    boxShadow: "0 12px 28px rgba(37, 99, 235, 0.35)",
  };

  return (
    <section
      className={`pqrs-form ${loading ? "pqrs-form--loading" : ""}`}
      style={{ padding: "5rem 1.5rem" }}
    >
      <div
        className="pqrs-form__container"
        style={{ maxWidth: "900px", margin: "0 auto" }}
      >
        {formInfo ? (
          <div
            className="pqrs-form__card"
            style={{
              padding: "4rem 2.5rem",
              textAlign: "center",
              borderRadius: "20px",
              boxShadow: "0 20px 45px rgba(0, 0, 0, 0.08)",
            }}
          >
            {badge ? (
              <span
                style={{
                  display: "inline-block",
                  padding: "0.4rem 1.1rem",
                  borderRadius: "999px",
                  backgroundColor: "rgba(37, 99, 235, 0.1)",
                  color: "#1d4ed8",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  marginBottom: "1.25rem",
                }}
              >
                {badge}
              </span>
            ) : null}

            <h2
              className="pqrs-form__title"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                marginBottom: "1.25rem",
              }}
            >
              {titulo}
              {tituloResaltado ? (
                <>
                  {" "}
                  <span className="text-gradient-blue">{tituloResaltado}</span>
                </>
              ) : null}
            </h2>

            {descripcion ? (
              <p
                className="pqrs-form__description"
                style={{
                  maxWidth: "680px",
                  margin: "0 auto 2.5rem",
                  fontSize: "1.1rem",
                  lineHeight: 1.7,
                  whiteSpace: "pre-line",
                }}
              >
                {descripcion}
              </p>
            ) : null}

            {url ? (
              <div
                className="pqrs-form__actions"
                style={{ justifyContent: "center" }}
              >
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={buttonStyle}
                >
                  {textoBoton}
                </a>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default PQRSForm;