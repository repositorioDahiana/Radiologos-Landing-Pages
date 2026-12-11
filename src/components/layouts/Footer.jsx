
import { useState, useEffect } from "react";

import logo from "../../assets/Iconos/logo-radiologos.png";
import google from "../../assets/Iconos/google.png";

const API_URL = import.meta.env.VITE_API_URL;
const ORGANIZACION_ID = 1;

function Footer() {
  const [contactos, setContactos] = useState([]);
  const [certificaciones, setCertificaciones] = useState([]);

  useEffect(() => {
    const obtenerFooter = async () => {
      try {
        const response = await fetch(
          `${API_URL}/footer/${ORGANIZACION_ID}`
        );

        if (!response.ok) {
          throw new Error("Error al consultar la información del footer");
        }

        const data = await response.json();

        if (data.success) {
          setContactos(data.contactos || []);
          setCertificaciones(data.certificaciones || []);
        }
      } catch (error) {
        console.error("Error cargando el footer:", error);
      }
    };

    obtenerFooter();
  }, []);

  // Configurar el comportamiento de cada enlace de contacto
  const obtenerAtributosEnlace = (url) => {
    if (!url) {
      return {
        href: "#",
        target: undefined,
        rel: undefined,
      };
    }

    const enlace = url.trim();

    // Teléfonos
    if (enlace.startsWith("tel:")) {
      return {
        href: enlace,
        target: undefined,
        rel: undefined,
      };
    }

    // Correos electrónicos
    if (enlace.startsWith("mailto:")) {
      return {
        href: enlace,
        target: undefined,
        rel: undefined,
      };
    }

    // WhatsApp y páginas externas
    if (
      enlace.startsWith("http://") ||
      enlace.startsWith("https://")
    ) {
      return {
        href: enlace,
        target: "_blank",
        rel: "noopener noreferrer",
      };
    }

    // Enlaces internos
    return {
      href: enlace,
      target: undefined,
      rel: undefined,
    };
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Logo + descripción */}
        <div className="footer-col">
          <img
            src={logo}
            className="footer-logo"
            alt="Logo Radiologos Asociados"
          />

          <a
            href="https://www.google.com/search?q=radiologos+pereira&sca_esv=88d66a416da09828&biw=1536&bih=730&sxsrf=ANbL-n4hFbTcpVMD0Di2sz0YZqRlLp6AFw%3A1781234681918&ei=-XsraqLCN76FwbkP6vm5wQU&ved=0ahUKEwjiouij4ICVAxW-QjABHep8LlgQ4dUDCBI&uact=5&oq=radiologos+pereira&gs_lp=Egxnd3Mtd2l6LXNlcnAiEnJhZGlvbG9nb3MgcGVyZWlyYTIFEAAYgAQyBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABDILEC4YgAQYxwEYrwFI4BtQ0gZY8hpwBXgBkAEAmAGHAqAB9BCqAQUwLjguNLgBA8gBAPgBAZgCEaAC8RHCAgoQABhHGNYEGLADwgIKECMYgAQYigUYJ8ICBBAjGCfCAg0QABiABBiKBRhDGLEDwgIQEC4YgAQYigUYQxjHARivAcICCBAAGIAEGLEDwgIGEAAYHhgNwgIFEAAY7wXCAgcQABiABBgNwgINEC4YgAQYDRjHARivAZgDAIgGAZAGCJIHBTUuNy41oAeUXrIHBTAuNy41uAfQEcIHBjAuMi4xNcgHXIAIAQ&sclient=gws-wiz-serp#sv=CAESzQEKuQEStgEKd0FNbjMteVNKMExpUDBwa0RoMktZaFcxQ2t5WVgxeHB6RHJIMTYyUExwa2NwMFRuMThPaG5EclREbEJoUThqMmduRnloWGhmY1dhY0I4V1FTLTMzQnJCZ29zby1tMEhqdlFpdTIwNTdEWEdwWDF3VUtyUDViUXE4EhdDSHdyYW83WEF1Q1d3YmtQXy1qUmtBTRoiQUpLTEZtSXFxUGxLVEtNalZQZnhZNDZqVjhNdVNFRmpWZxIEODA1MRoBMyoAMAA4AUAAGAAgjZXDpg9KAhAC"
            target="_blank"
            rel="noopener noreferrer"
            className="google-rating"
          >
            <img
              src={google}
              className="google-mini-logo"
              alt="Google"
            />

            <div className="google-stars">
              ★★★★★
            </div>

            <p className="google-text">
              Califícanos en Google
            </p>
          </a>
        </div>

        {/* Servicios + Certificaciones dinámicas */}
        <div className="footer-col">
          <ul>
            <li>
              <a href="/services">Servicios</a>
            </li>

            <li>
              <a href="/about">Conócenos</a>
            </li>

            <li>
              <a href="/specialists">Nuestros profesionales</a>
            </li>
          </ul>

          <div className="footer-logos">
            {certificaciones.map((certificacion) => (
              certificacion.imagen_url && (
                <img
                  key={certificacion.id}
                  src={certificacion.imagen_url}
                  className="footer-certificacion-logo"
                  alt="Certificación"
                />
              )
            ))}
          </div>
        </div>

        {/* Pacientes */}
        <div className="footer-col">
          <ul>
            <li>
              <a
                href="https://appcedira.com/solicitarcita/public/solicitud-examen"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pide tu cita
              </a>
            </li>

            <li>
              <a href="/services#especialidad">
                Especialidades
              </a>
            </li>

            <li>
              <a href="/dataprotection">
                Política de datos
              </a>
            </li>

            <li>
              <a
                href="/pqrs"
                target="_blank"
                rel="noopener noreferrer"
              >
                PQRS
              </a>
            </li>
          </ul>
        </div>

        {/* Contacto dinámico desde footer_contacto */}
        <div className="footer-col">
          <h4>Contacto</h4>

          <ul className="contact-list">
            {contactos.map((contacto) => {
              const enlace = obtenerAtributosEnlace(contacto.url);

              return (
                <li key={contacto.id}>

                  {contacto.icono_url && (
                    <img
                      src={contacto.icono_url}
                      alt=""
                    />
                  )}

                  <a
                    href={enlace.href}
                    target={enlace.target}
                    rel={enlace.rel}
                  >
                    {contacto.valor}
                  </a>

                </li>
              );
            })}
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>
          © 2026 Radiologos Asociados. Todos los derechos reservados.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
