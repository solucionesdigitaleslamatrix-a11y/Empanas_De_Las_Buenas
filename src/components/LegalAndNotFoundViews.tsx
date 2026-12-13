import React from 'react';
import { ArrowLeft, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';
import { EmpanadaSteamIllustration } from './BrandMarkIllustrations';

interface ComplementaryProps {
  onBackHome: () => void;
}

interface LegalSection {
  heading: string;
  body: string;
}

interface LegalDocumentContent {
  kicker: string;
  title: string;
  notice: string;
  sections: LegalSection[];
}

export function LegalPageView({
  type,
  onBackHome,
}: ComplementaryProps & { type: 'privacidad' | 'cookies' | 'terminos' }) {
  const documents: Record<'privacidad' | 'cookies' | 'terminos', LegalDocumentContent> = {
    privacidad: {
      kicker: 'Protección de datos personales · Colombia',
      title: 'Política de privacidad y tratamiento de datos',
      notice:
        'Documento base de carácter informativo preparado para Empanadas de las buenas, sujeto a revisión jurídica y completitud de los campos marcados con [COMPLETAR] antes de su publicación definitiva.',
      sections: [
        {
          heading: '1. Responsable del tratamiento',
          body: `${BUSINESS_INFO.name}, establecimiento de comercio ubicado en ${BUSINESS_INFO.address} (${BUSINESS_INFO.neighborhood}). Razón social o titular del establecimiento: [COMPLETAR]. NIT: [COMPLETAR]. Correo electrónico para asuntos legales y habeas data: [COMPLETAR]. Teléfono fijo: ${BUSINESS_INFO.phoneDisplay}. WhatsApp oficial: ${BUSINESS_INFO.whatsappDisplay}.`,
        },
        {
          heading: '2. Datos tratados y origen',
          body: 'Este sitio web no solicita registro de cuentas ni almacena bases de datos de clientes en servidores propios. Los datos ingresados en el generador de consulta de pedido (nombre, número de teléfono, modalidad elegida, dirección en caso de domicilio y observaciones) se procesan únicamente en tu navegador para armar el resumen que luego comunicas por WhatsApp o por teléfono al establecimiento.',
        },
        {
          heading: '3. Finalidades del tratamiento',
          body: 'Cuando compartes voluntariamente tus datos por WhatsApp, teléfono o de forma presencial en mostrador, se utilizan exclusivamente para gestionar la preparación, entrega o recogida de tu pedido, coordinar domicilios, atender consultas sobre el menú y cumplir obligaciones contables o de atención al consumidor.',
        },
        {
          heading: '4. Derechos de los titulares (Ley 1581 de 2012)',
          body: 'Conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013, como titular puedes conocer, actualizar y rectificar tus datos personales, solicitar prueba de la autorización otorgada, recibir información sobre su uso y solicitar la supresión o revocatoria de la autorización cuando proceda.',
        },
        {
          heading: '5. Canales de consulta, reclamos y conservación',
          body: `Las consultas o reclamos sobre datos personales pueden radicarse presencialmente en ${BUSINESS_INFO.address}, vía telefónica al ${BUSINESS_INFO.phoneDisplay}, por WhatsApp al ${BUSINESS_INFO.whatsappDisplay} o mediante el correo oficial: [COMPLETAR]. Plazo interno de conservación y protocolo de seguridad documental: [COMPLETAR].`,
        },
      ],
    },
    cookies: {
      kicker: 'Transparencia técnica del sitio',
      title: 'Política de cookies y recursos externos',
      notice:
        'Texto informativo alineado con la configuración técnica actual del sitio. Cualquier herramienta adicional que se integre a futuro deberá quedar declarada en este apartado.',
      sections: [
        {
          heading: '1. Alcance y estado actual',
          body: 'El sitio web de Empanadas de las buenas no instala cookies propias de publicidad, perfilamiento comercial, remarketing ni píxeles de analítica de comportamiento.',
        },
        {
          heading: '2. Fuentes tipográficas del sitio',
          body: 'Para mostrar correctamente las tipografías editoriales del sitio, el navegador realiza solicitudes técnicas de estilo y archivo a Google Fonts. Estas peticiones transmiten información técnica estándar de red necesaria para cargar las fuentes sin finalidades publicitarias declaradas por este establecimiento.',
        },
        {
          heading: '3. Mapa de ubicación incrustado (Google Maps)',
          body: 'La sección de ubicación incluye un visor de mapa incrustado de Google Maps para facilitar tu llegada al local. Al visualizar esta sección, Google Maps puede emplear cookies técnicas o registros propios sujetos a sus políticas externas.',
        },
        {
          heading: '4. Control desde el navegador y futuras actualizaciones',
          body: 'Puedes bloquear o eliminar cookies en cualquier momento desde la configuración de privacidad de tu navegador. En caso de incorporar herramientas de analítica o reservas en línea en el futuro, se actualizará el detalle y mecanismo de consentimiento aquí: [COMPLETAR].',
        },
      ],
    },
    terminos: {
      kicker: 'Condiciones comerciales y de servicio',
      title: 'Términos y condiciones de atención',
      notice:
        'Borrador informativo adaptado al servicio presencial, para llevar y domicilio telefónico del restaurante. Debe validarse y completarse con los datos mercantiles y tributarios del titular.',
      sections: [
        {
          heading: '1. Objeto y uso del sitio web',
          body: 'Este sitio web tiene carácter informativo y facilita la consulta de la carta, ubicación, horarios y armado local de un resumen de pedido. La página no procesa pagos en línea ni constituye confirmación automática de compra.',
        },
        {
          heading: '2. Información de productos, precios y disponibilidad',
          body: `Las fotografías mostradas tienen carácter ilustrativo sobre la oferta del restaurante. Los precios unitarios vigentes de cada plato, combo o bebida se confirman directamente en mostrador, por WhatsApp al ${BUSINESS_INFO.whatsappDisplay} o llamando al ${BUSINESS_INFO.phoneDisplay}, y están sujetos a disponibilidad diaria.`,
        },
        {
          heading: '3. Modalidades, horarios y domicilios',
          body: `Atendemos consumo en mesa, pedidos para llevar y entregas a domicilio por WhatsApp o teléfono dentro de nuestro horario (${BUSINESS_INFO.scheduleWeek} · ${BUSINESS_INFO.scheduleSunday}). Aceptamos ${BUSINESS_INFO.payments}. Zona exacta de cobertura, tiempos estimados y eventual costo de domicilio: [COMPLETAR].`,
        },
        {
          heading: '4. Derechos del consumidor (Ley 1480 de 2011)',
          body: `De conformidad con el Estatuto del Consumidor colombiano (Ley 1480 de 2011), cualquier novedad sobre calidad, estado o entrega de un pedido puede reportarse de inmediato en el mostrador de ${BUSINESS_INFO.address}, por WhatsApp al ${BUSINESS_INFO.whatsappDisplay} o al teléfono ${BUSINESS_INFO.phoneDisplay}. Canal escrito de peticiones, quejas y reclamos: [COMPLETAR].`,
        },
        {
          heading: '5. Propiedad intelectual e identificación legal',
          body: `El nombre comercial, el emblema visual y las fotografías del restaurante pertenecen a ${BUSINESS_INFO.name} o cuentan con autorización para su exhibición en este sitio. Razón social, NIT y número de matrícula mercantil: [COMPLETAR].`,
        },
      ],
    },
  };

  const content = documents[type];

  return (
    <main className="bg-[#f3e330] text-[#100907] py-14 md:py-20 min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-[12px] border-2 border-[#100907] bg-[#fbf6e6] text-[#100907] font-semibold text-sm hover:bg-[#100907] hover:text-[#f3e330] transition-colors duration-150 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al inicio</span>
        </button>

        <header className="space-y-3 border-b-2 border-[#100907] pb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#e23d1a]">
            {content.kicker}
          </p>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-[#100907] leading-tight">
            {content.title}
          </h1>
          <p className="text-sm leading-relaxed text-[#100907]/85 border-l-4 border-[#100907] pl-4 bg-[#fbf6e6]/80 py-2.5 pr-3">
            {content.notice}
          </p>
        </header>

        <div className="rounded-[24px] border-2 border-[#100907] bg-[#fbf6e6] divide-y divide-[#100907]/20">
          {content.sections.map((section) => (
            <section key={section.heading} className="p-6 sm:p-7 space-y-2">
              <h2 className="font-display font-bold text-lg sm:text-xl text-[#100907]">
                {section.heading}
              </h2>
              <p className="text-base leading-relaxed text-[#100907]/90">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

export function NotFoundView({ onBackHome }: ComplementaryProps) {
  return (
    <main className="bg-[#f3e330] text-[#100907] py-16 md:py-24 min-h-[72vh] flex items-center">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[28px] border-2 border-[#100907] bg-[#e23d1a] p-7 sm:p-12">
          <div className="lg:col-span-7 space-y-5">
            <span className="font-display font-black text-6xl sm:text-8xl text-[#f3e330] block leading-none tabular-nums">
              404
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-[#f3e330] leading-tight">
              Esta ruta no salió del mostrador
            </h1>
            <p className="text-base sm:text-lg text-[#100907] font-medium max-w-[46ch] leading-relaxed">
              La página que buscas no existe o cambió de dirección, pero nuestras empanadas crocantes y el ají de la casa siguen esperándote en la carta principal.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-[12px] bg-[#100907] text-[#f3e330] font-semibold text-base hover:bg-[#fbf6e6] hover:text-[#100907] border-2 border-[#100907] transition-colors duration-150 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Volver al inicio</span>
              </button>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-[12px] bg-[#fbf6e6] text-[#100907] border-2 border-[#100907] font-semibold text-base hover:bg-[#f3e330] transition-colors duration-150 tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Llamar {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="rounded-[24px] border-2 border-[#100907] bg-[#fbf6e6] p-8 flex flex-col items-center text-center gap-3 w-full max-w-sm">
              <EmpanadaSteamIllustration className="w-40 h-28" />
              <p className="font-display font-bold text-xl text-[#100907]">
                {BUSINESS_INFO.name}
              </p>
              <p className="text-sm text-[#100907]/85">
                {BUSINESS_INFO.address} · {BUSINESS_INFO.neighborhood}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
