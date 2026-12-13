import type { MenuCategory, MenuItem } from '../data/restaurantData';

export type ServiceMode = 'mesa' | 'llevar' | 'domicilio';

export interface SelectedDish {
  id: string;
  name: string;
  quantity: number;
}

export interface InquiryFormInput {
  customerName: string;
  phone: string;
  serviceMode: ServiceMode;
  address: string;
  notes: string;
}

export interface InquiryValidationErrors {
  customerName?: string;
  phone?: string;
  address?: string;
}

export function filterMenuItems(items: MenuItem[], category: MenuCategory): MenuItem[] {
  if (category === 'todas') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function addDishToSelection(
  current: SelectedDish[],
  item: Pick<MenuItem, 'id' | 'name'>
): SelectedDish[] {
  const existing = current.find((entry) => entry.id === item.id);
  if (existing) {
    return current.map((entry) =>
      entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
    );
  }
  return [...current, { id: item.id, name: item.name, quantity: 1 }];
}

export function updateDishQuantity(
  current: SelectedDish[],
  id: string,
  delta: number
): SelectedDish[] {
  return current
    .map((entry) =>
      entry.id === id ? { ...entry, quantity: entry.quantity + delta } : entry
    )
    .filter((entry) => entry.quantity > 0);
}

export function countSelectedDishes(selection: SelectedDish[]): number {
  return selection.reduce((total, item) => total + item.quantity, 0);
}

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  const trimmedName = input.customerName.trim();
  const digitsOnly = input.phone.replace(/\D/g, '');

  if (trimmedName.length < 2) {
    errors.customerName = 'Ingresa tu nombre para poder atenderte.';
  }

  if (digitsOnly.length < 7 || digitsOnly.length > 13) {
    errors.phone = 'Ingresa un teléfono válido en Colombia (mínimo 7 dígitos).';
  }

  if (input.serviceMode === 'domicilio' && input.address.trim().length < 6) {
    errors.address = 'Indica la dirección en Kennedy o barrio cercano para el domicilio.';
  }

  return errors;
}

export function formatInquirySummary(
  input: InquiryFormInput,
  dishes: SelectedDish[]
): string {
  const modeLabels: Record<ServiceMode, string> = {
    mesa: 'Consumo en mesa (Cl. 37 Sur #78c-29, Kennedy)',
    llevar: 'Pedido para llevar',
    domicilio: 'Entrega a domicilio',
  };

  const lines: string[] = [
    `Consulta para Empanadas de las buenas`,
    `Nombre: ${input.customerName.trim()}`,
    `Teléfono: ${input.phone.trim()}`,
    `Modalidad: ${modeLabels[input.serviceMode]}`,
  ];

  if (input.serviceMode === 'domicilio' && input.address.trim()) {
    lines.push(`Dirección: ${input.address.trim()}`);
  }

  if (dishes.length > 0) {
    lines.push('Productos seleccionados:');
    for (const dish of dishes) {
      lines.push(`- ${dish.quantity}x ${dish.name}`);
    }
  } else {
    lines.push('Productos: Consultar disponibilidad del menú del día');
  }

  if (input.notes.trim()) {
    lines.push(`Notas: ${input.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(phoneDigits: string, summary: string): string {
  const normalizedDigits = phoneDigits.replace(/\D/g, '');
  const trimmedSummary = summary.trim();
  if (!trimmedSummary) {
    return `https://wa.me/${normalizedDigits}`;
  }
  return `https://wa.me/${normalizedDigits}?text=${encodeURIComponent(trimmedSummary)}`;
}
