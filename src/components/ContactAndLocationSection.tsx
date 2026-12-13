import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  CreditCard,
  Copy,
  Check,
  Minus,
  Plus,
  Trash2,
  MessageCircle,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';
import {
  buildWhatsAppOrderUrl,
  formatInquirySummary,
  validateInquiryForm,
  type InquiryValidationErrors,
  type SelectedDish,
  type ServiceMode,
} from '../utils/orderLogic';

interface ContactAndLocationSectionProps {
  selectedDishes: SelectedDish[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onClearDishes: () => void;
}

export function ContactAndLocationSection({
  selectedDishes,
  onUpdateQuantity,
  onClearDishes,
}: ContactAndLocationSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceMode, setServiceMode] = useState<ServiceMode>('llevar');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateInquiryForm({
      customerName,
      phone,
      serviceMode,
      address,
      notes,
    });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedSummary(null);
      return;
    }

    const summary = formatInquirySummary(
      { customerName, phone, serviceMode, address, notes },
      selectedDishes
    );
    setSubmittedSummary(summary);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="ubicacion"
      aria-labelledby="ubicacion-heading"
      className="bg-[#e23d1a] text-[#100907] py-16 md:py-24 border-t-2 border-[#100907]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Columna izquierda: Ficha verificada + Mapa bajo demanda */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#f3e330]">
                Visítanos en Kennedy o pide a domicilio
              </p>
              <h2
                id="ubicacion-heading"
                className="font-display font-black text-[clamp(1.95rem,3.4vw,2.85rem)] leading-[1.04] tracking-[-0.025em] text-[#f3e330]"
              >
                Encuéntranos en la zona de Kennedy
              </h2>
            </div>

            <div className="rounded-[20px] border-2 border-[#100907] bg-[#fbf6e6] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-[#e23d1a]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-base text-[#100907]">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="text-sm text-[#100907]/80">
                    {BUSINESS_INFO.neighborhood}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#100907]/20 pt-4">
                <Clock className="w-5 h-5 shrink-0 mt-0.5 text-[#e23d1a]" aria-hidden="true" />
                <div className="text-sm space-y-1 text-[#100907]">
                  <p className="font-semibold">{BUSINESS_INFO.scheduleWeek}</p>
                  <p>{BUSINESS_INFO.scheduleSunday}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#100907]/20 pt-4">
                <CreditCard className="w-5 h-5 shrink-0 mt-0.5 text-[#e23d1a]" aria-hidden="true" />
                <div className="text-sm text-[#100907]">
                  <p className="font-semibold">Medios de pago: {BUSINESS_INFO.payments}</p>
                  <p className="text-[#100907]/80">
                    Atención en mesa, para llevar y domicilio telefónico
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#100907]/20 pt-4">
                <Phone className="w-5 h-5 shrink-0 mt-0.5 text-[#e23d1a]" aria-hidden="true" />
                <div className="text-sm text-[#100907] space-y-1.5">
                  <p className="font-semibold tabular-nums">
                    Teléfono fijo:{' '}
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="underline underline-offset-4 hover:text-[#e23d1a]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </p>
                  <p className="font-semibold tabular-nums">
                    WhatsApp:{' '}
                    <a
                      href={BUSINESS_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-[#e23d1a]"
                    >
                      {BUSINESS_INFO.whatsappDisplay}
                    </a>
                  </p>
                  <p className="text-[#100907]/85 pt-0.5">
                    Redes oficiales:{' '}
                    <a
                      href={BUSINESS_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-4 hover:text-[#e23d1a]"
                    >
                      Facebook
                    </a>{' '}
                    <span aria-hidden="true">·</span>{' '}
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-4 hover:text-[#e23d1a]"
                    >
                      Instagram ({BUSINESS_INFO.instagramHandle})
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Mapa incrustado nativo de Google Maps */}
            <div className="rounded-[20px] border-2 border-[#100907] bg-[#fbf6e6] overflow-hidden">
              <div className="aspect-[4/3] w-full">
                <iframe
                  title="Mapa de ubicación de Empanadas de las buenas en Kennedy, Bogotá"
                  src="https://maps.google.com/maps?q=Empanadas%20de%20las%20buenas%2C%20Cl.%2037%20Sur%20%2378c-29%2C%20Bogot%C3%A1&t=&z=16&ie=UTF8&iwloc=B&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Columna derecha: Generador validado de resumen de consulta */}
          <div id="contacto" className="lg:col-span-7">
            <div className="rounded-[24px] border-2 border-[#100907] bg-[#fbf6e6] p-6 sm:p-8 space-y-6">
              <div className="space-y-2 border-b-2 border-[#100907] pb-5">
                <p className="text-sm font-semibold uppercase tracking-wide text-[#e23d1a]">
                  Atención telefónica directa
                </p>
                <h3 className="font-bold text-2xl sm:text-3xl text-[#100907]">
                  Prepara tu pedido o consulta de domicilio
                </h3>
                <p className="text-base text-[#100907]/85">
                  Organiza los platos que deseas consultar y genera un resumen claro para enviarlo por{' '}
                  <a
                    href={BUSINESS_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline underline-offset-4 text-[#100907] tabular-nums"
                  >
                    WhatsApp ({BUSINESS_INFO.whatsappDisplay})
                  </a>{' '}
                  o confirmarlo llamando al{' '}
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-semibold underline underline-offset-4 text-[#100907] tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  .
                </p>
              </div>

              {/* Lista de platos seleccionados */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-semibold text-sm uppercase tracking-wide text-[#100907]">
                    Productos en tu consulta ({selectedDishes.reduce((s, d) => s + d.quantity, 0)})
                  </span>
                  {selectedDishes.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearDishes}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#e23d1a] hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Vaciar lista</span>
                    </button>
                  )}
                </div>

                {selectedDishes.length === 0 ? (
                  <p className="text-sm text-[#100907]/80 py-3 border-t border-b border-[#100907]/20">
                    Aún no agregaste platos desde la carta. Puedes añadirlos arriba o indicar tu consulta directamente abajo.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#100907]/20 border-t border-b border-[#100907]/20">
                    {selectedDishes.map((dish) => (
                      <li
                        key={dish.id}
                        className="py-2.5 flex items-center justify-between gap-4"
                      >
                        <span className="font-medium text-base text-[#100907]">
                          {dish.name}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            aria-label={`Quitar una unidad de ${dish.name}`}
                            onClick={() => onUpdateQuantity(dish.id, -1)}
                            className="w-9 h-9 inline-flex items-center justify-center rounded-[10px] border-2 border-[#100907] bg-[#f3e330] hover:bg-[#100907] hover:text-[#f3e330] transition-colors duration-150 cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-6 text-center font-bold tabular-nums">
                            {dish.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Agregar una unidad de ${dish.name}`}
                            onClick={() => onUpdateQuantity(dish.id, 1)}
                            className="w-9 h-9 inline-flex items-center justify-center rounded-[10px] border-2 border-[#100907] bg-[#f3e330] hover:bg-[#100907] hover:text-[#f3e330] transition-colors duration-150 cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-semibold mb-1.5 text-[#100907]"
                    >
                      Tu nombre
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ej. Laura Gómez"
                      aria-invalid={Boolean(errors.customerName)}
                      className="w-full px-4 py-3 min-h-[44px] rounded-[12px] border-2 border-[#100907] bg-[#fbf6e6] text-[#100907] placeholder:text-[#100907]/45 text-base"
                    />
                    {errors.customerName && (
                      <p role="alert" className="text-sm font-semibold text-[#e23d1a] mt-1">
                        {errors.customerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-sm font-semibold mb-1.5 text-[#100907]"
                    >
                      Teléfono de contacto
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ej. 3001234567"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full px-4 py-3 min-h-[44px] rounded-[12px] border-2 border-[#100907] bg-[#fbf6e6] text-[#100907] placeholder:text-[#100907]/45 text-base tabular-nums"
                    />
                    {errors.phone && (
                      <p role="alert" className="text-sm font-semibold text-[#e23d1a] mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold mb-1.5 text-[#100907]">
                    ¿Cómo quieres tu pedido?
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'mesa' as ServiceMode, label: 'En mesa' },
                      { id: 'llevar' as ServiceMode, label: 'Para llevar' },
                      { id: 'domicilio' as ServiceMode, label: 'Domicilio' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setServiceMode(opt.id)}
                        aria-pressed={serviceMode === opt.id}
                        className={`py-2.5 px-3 min-h-[44px] rounded-[12px] border-2 border-[#100907] text-sm font-semibold cursor-pointer transition-colors duration-150 ${
                          serviceMode === opt.id
                            ? 'bg-[#100907] text-[#f3e330]'
                            : 'bg-[#fbf6e6] text-[#100907] hover:bg-[#f3e330]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {serviceMode === 'domicilio' && (
                  <div>
                    <label
                      htmlFor="inquiry-address"
                      className="block text-sm font-semibold mb-1.5 text-[#100907]"
                    >
                      Dirección de entrega en Kennedy
                    </label>
                    <input
                      id="inquiry-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Ej. Cra 78 # 38 Sur - 12, Apto 302"
                      aria-invalid={Boolean(errors.address)}
                      className="w-full px-4 py-3 min-h-[44px] rounded-[12px] border-2 border-[#100907] bg-[#fbf6e6] text-[#100907] placeholder:text-[#100907]/45 text-base"
                    />
                    {errors.address && (
                      <p role="alert" className="text-sm font-semibold text-[#e23d1a] mt-1">
                        {errors.address}
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="inquiry-notes"
                    className="block text-sm font-semibold mb-1.5 text-[#100907]"
                  >
                    Indicaciones adicionales (opcional)
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. Con ají de la casa aparte, pago con tarjeta o efectivo"
                    className="w-full px-4 py-3 rounded-[12px] border-2 border-[#100907] bg-[#fbf6e6] text-[#100907] placeholder:text-[#100907]/45 text-base"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 min-h-[48px] rounded-[12px] bg-[#100907] text-[#f3e330] font-semibold text-base tracking-tight hover:bg-[#e23d1a] hover:text-[#100907] border-2 border-[#100907] transition-colors duration-150 cursor-pointer"
                >
                  Generar resumen de pedido para confirmar
                </button>
              </form>

              {submittedSummary && (
                <div
                  role="status"
                  className="rounded-[20px] border-2 border-[#100907] bg-[#f3e330] p-5 space-y-4"
                >
                  <div className="space-y-1">
                    <h4 className="font-bold text-xl text-[#100907]">
                      Resumen listo para enviar o confirmar
                    </h4>
                    <p className="text-sm text-[#100907]/85">
                      Este resumen se genera en tu dispositivo. Puedes enviarlo directo por WhatsApp al{' '}
                      <strong className="tabular-nums">{BUSINESS_INFO.whatsappDisplay}</strong> o llamar a la línea fija{' '}
                      <strong className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</strong>.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-sm bg-[#fbf6e6] text-[#100907] p-4 rounded-[12px] border-2 border-[#100907]">
                    {submittedSummary}
                  </pre>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppOrderUrl(BUSINESS_INFO.whatsappDigits, submittedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-[12px] bg-[#e23d1a] text-[#100907] border-2 border-[#100907] font-semibold text-sm hover:bg-[#100907] hover:text-[#f3e330] transition-colors duration-150"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Enviar por WhatsApp</span>
                    </a>

                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-[12px] bg-[#100907] text-[#f3e330] font-semibold text-sm hover:bg-[#fbf6e6] hover:text-[#100907] border-2 border-[#100907] transition-colors duration-150"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="tabular-nums">Llamar al {BUSINESS_INFO.phoneDisplay}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-[12px] bg-[#fbf6e6] text-[#100907] border-2 border-[#100907] font-semibold text-sm cursor-pointer hover:bg-[#100907] hover:text-[#f3e330] transition-colors duration-150"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Resumen copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copiar resumen</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
