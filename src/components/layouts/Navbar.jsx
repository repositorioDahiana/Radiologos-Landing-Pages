
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

function Navbar() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    const obtenerMenu = async () => {
      try {
        const response = await fetch(
          `${API_URL}/menu-superior/${ORGANIZACION_ID}`
        );

        if (!response.ok) {
          throw new Error("Error al consultar el menú superior");
        }

        const resultado = await response.json();

        setMenu(resultado.data || []);
      } catch (error) {
        console.error("Error cargando menú superior:", error);
      }
    };

    obtenerMenu();
  }, []);

  // Identificar el botón PSE
  const esPSE = (valor) =>
    valor?.trim().toLowerCase() === "pagos seguros en línea";

  // Identificar el teléfono para conservar el comportamiento tel:
  const esTelefono = (valor) =>
    valor?.trim().toLowerCase() === "teléfono" ||
    valor?.trim().toLowerCase() === "telefono";

  return (
    <div className="topbar-clean w-full">
      <div className="topbar-inner w-full px-6 py-2">

        {/* Logos */}
        <div className="topbar-logos">
          <a
            href="https://www.cedicaf.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/src/assets/Iconos/logo-cedicaf.png"
              className="topbar-logo cedicaf-logo"
              alt="Cedicaf"
            />
          </a>

          <a
            href="https://diaxme.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/src/assets/Iconos/logo-dioxme.png"
              className="topbar-logo diaxme-logo"
              alt="Dioxme"
            />
          </a>
        </div>

        {/* Opciones dinámicas */}
        <div className="topbar-actions">
          {menu.map((item) => {
            if (esPSE(item.valor)) {
              return (
                <a
                  key={item.id}
                  href={item.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pse-button"
                >
                  <div className="pse-icon-zone">
                    <img
                      src={item.icono_url}
                      alt={item.valor}
                    />
                  </div>

                  <span className="pse-text hide-mobile-sm">
                    {item.valor}
                  </span>
                </a>
              );
            }

            const telefono = esTelefono(item.valor);

            const url = telefono
              ? `tel:${(item.url || "").replace(/^tel:/i, "")}`
              : item.url || "#";

            return (
              <a
                key={item.id}
                href={url}
                target={
                  !telefono && /^https?:\/\//i.test(url)
                    ? "_blank"
                    : undefined
                }
                rel={
                  !telefono && /^https?:\/\//i.test(url)
                    ? "noopener noreferrer"
                    : undefined
                }
                className={`top-link ${telefono ? "phone-link" : ""}`}
              >
                <div className="icon-box">
                  <img
                    src={item.icono_url}
                    alt={item.valor}
                  />
                </div>

                <span
                  className={`top-link-text ${
                    telefono ? "hide-mobile-md" : "hide-mobile-sm"
                  }`}
                >
                  {item.valor}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
