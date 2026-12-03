import React, { useState, useEffect } from "react";

const PdfModal = ({ pdfUrl }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Abre el modal automáticamente al cargar el componente
    setIsOpen(true);
  }, []);

  if (!isOpen) return null;

  return (
    // Fondo transparente con blur ajustado
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/20 backdrop-blur-md p-4 transition-all duration-300">
      
      {/* 
        AJUSTES REALIZADOS EN ESTE CONTENEDOR:
        - mt-20: Deja espacio libre por debajo del menú principal.
        - max-w-2xl: Reduce el ancho del modal para hacerlo más compacto.
        - h-[65vh]: Reduce la altura al 65% de la pantalla (más pequeño y estilizado).
      */}
      <div className="relative w-full max-w-2xl bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[65vh] border border-white/20 mt-20">
        
        {/* Encabezado del Modal */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200 bg-white/50">
          <h3 className="text-base font-semibold text-gray-800">
            Información Importante
          </h3>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-500 hover:text-gray-800 hover:bg-gray-200/50 rounded-full p-1.5 transition-colors duration-200 focus:outline-none"
            aria-label="Cerrar modal"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Creador/Visor del PDF */}
        <div className="flex-1 w-full h-full bg-gray-100/50">
          <iframe
            src={pdfUrl}
            title="Documento PDF"
            className="w-full h-full border-0"
          />
        </div>

        {/* Pie del Modal */}
        <div className="flex justify-end px-5 py-2.5 bg-white/50 border-t border-gray-200">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-1.5 bg-blue-600/90 text-white font-medium text-xs rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default PdfModal;