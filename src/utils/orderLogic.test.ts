import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/restaurantData';
import {
  addDishToSelection,
  buildWhatsAppOrderUrl,
  countSelectedDishes,
  filterMenuItems,
  formatInquirySummary,
  updateDishQuantity,
  validateInquiryForm,
} from './orderLogic';

test('filterMenuItems filters accurately by category', () => {
  const all = filterMenuItems(MENU_ITEMS, 'todas');
  assert.equal(all.length, MENU_ITEMS.length);

  const empanadas = filterMenuItems(MENU_ITEMS, 'empanadas');
  assert.equal(empanadas.length, 3);
  assert.ok(empanadas.every((item) => item.category === 'empanadas'));

  const bebidas = filterMenuItems(MENU_ITEMS, 'bebidas');
  assert.equal(bebidas.length, 3);
  assert.ok(bebidas.some((item) => item.id === 'gaseosas-vidrio-350ml'));

  const parrilla = filterMenuItems(MENU_ITEMS, 'parrilla');
  assert.equal(parrilla.length, 8);
  assert.ok(parrilla.some((item) => item.id === 'chorizo-limon-arepa'));
});

test('selection helpers add, increment, decrement and remove items', () => {
  let selection = addDishToSelection([], { id: 'empanada-carne', name: 'Empanada de carne' });
  selection = addDishToSelection(selection, { id: 'empanada-carne', name: 'Empanada de carne' });
  selection = addDishToSelection(selection, { id: 'jugo-mango', name: 'Jugo de mango' });

  assert.equal(countSelectedDishes(selection), 3);

  selection = updateDishQuantity(selection, 'jugo-mango', -1);
  assert.equal(selection.length, 1);
  assert.equal(countSelectedDishes(selection), 2);
});

test('validateInquiryForm requires name, valid phone, and address for domicilio', () => {
  const emptyErrors = validateInquiryForm({
    customerName: ' ',
    phone: '123',
    serviceMode: 'domicilio',
    address: 'Cr 78',
    notes: '',
  });
  assert.ok(emptyErrors.customerName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.address);

  const validMesa = validateInquiryForm({
    customerName: 'Camila Rojas',
    phone: '6012643513',
    serviceMode: 'mesa',
    address: '',
    notes: '',
  });
  assert.deepEqual(validMesa, {});

  const validDomicilio = validateInquiryForm({
    customerName: 'Camila Rojas',
    phone: '3105551234',
    serviceMode: 'domicilio',
    address: 'Cl. 38 Sur #78-10, Kennedy',
    notes: '',
  });
  assert.deepEqual(validDomicilio, {});
});

test('formatInquirySummary includes selected dishes and service mode', () => {
  const summary = formatInquirySummary(
    {
      customerName: 'Andrés',
      phone: '3105551234',
      serviceMode: 'llevar',
      address: '',
      notes: 'Con bastante ají',
    },
    [{ id: 'empanada-mixta', name: 'Empanada mixta', quantity: 4 }]
  );

  assert.match(summary, /Andrés/);
  assert.match(summary, /4x Empanada mixta/);
  assert.match(summary, /Pedido para llevar/);
  assert.match(summary, /Con bastante ají/);

  const domicilioSummary = formatInquirySummary(
    {
      customerName: 'Laura',
      phone: '3125559988',
      serviceMode: 'domicilio',
      address: 'Cra 78K #37 Sur-12',
      notes: '',
    },
    []
  );

  assert.match(domicilioSummary, /Entrega a domicilio/);
  assert.match(domicilioSummary, /Cra 78K #37 Sur-12/);
  assert.match(domicilioSummary, /Consultar disponibilidad del menú del día/);
});

test('buildWhatsAppOrderUrl builds encoded wa.me link with normalized digits', () => {
  const url = buildWhatsAppOrderUrl('+57 310 5745764', '2x Empanada de carne\nCon ají');
  assert.ok(url.startsWith('https://wa.me/573105745764?text='));
  const textParam = url.split('?text=')[1];
  assert.equal(decodeURIComponent(textParam), '2x Empanada de carne\nCon ají');

  assert.equal(buildWhatsAppOrderUrl('+57 310 5745764', '   '), 'https://wa.me/573105745764');
});
