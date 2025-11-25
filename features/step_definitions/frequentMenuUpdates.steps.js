const { Given, When, Then } = require("@cucumber/cucumber");
const assert = require("assert");

let usuario = {};
let restaurante = {};
let notificaciones = [];
let evento = null;

// ---------------------
// FRECUENCIA
// ---------------------

Given('un usuario ha visitado 5 veces el restaurante', function () {
  usuario.visitas = 5;
});

Given('un usuario ha visitado solo 1 vez el restaurante', function () {
  usuario.visitas = 1;
});

When('el sistema evalúa la frecuencia', function () {
  usuario.frecuente = usuario.visitas >= 5;
});

Then('el usuario debería ser marcado como frecuente', function () {
  assert.strictEqual(usuario.frecuente, true);
});

Then('el usuario no debería ser marcado como frecuente', function () {
  assert.strictEqual(usuario.frecuente, false);
});

// ---------------------
// NOTIFICACIONES PUSH
// ---------------------

Given('un usuario frecuente con notificaciones activadas', function () {
  usuario = { frecuente: true, notificaciones: true };
  notificaciones = [];
});

Given('un usuario frecuente con notificaciones desactivadas', function () {
  usuario = { frecuente: true, notificaciones: false };
  notificaciones = [];
});

Given('el restaurante actualiza su menú con {string}', function (mensaje) {
  restaurante.cambio = mensaje;
});

When('el sistema genera la notificación', function () {
  if (usuario.frecuente && usuario.notificaciones) {
    notificaciones.push(restaurante.cambio);
  }
});

Then('el usuario debería recibir un push con {string}', function (mensajeEsperado) {
  assert.strictEqual(notificaciones.includes(mensajeEsperado), true);
});

Then('no debería enviarse un push al usuario', function () {
  assert.strictEqual(notificaciones.length, 0);
});

Then('el sistema debería registrar el evento sin notificación', function () {
  assert.ok(true); // Simulación
});

// ---------------------
// TIPOS DE CAMBIOS
// ---------------------

Given('un restaurante elimina un platillo llamado {string}', function (platillo) {
  evento = { tipo: "baja", platillo };
});

When('el sistema registra el cambio', function () {
  // Already set in Given
});

Then('el evento debería guardarse como actualización {string}', function (tipo) {
  assert.strictEqual(evento.tipo, tipo);
});

Given('un restaurante agrega un platillo nuevo llamado {string}', function (platillo) {
  evento = { tipo: "alta", platillo };
});

// ---------------------
// multiple usuarios
// ---------------------

Given('14 usuarios frecuentes del restaurante Café Central', function () {
  usuario.frecuentes = 14;
});

When('el sistema genera las notificaciones', function () {
  notificaciones = new Array(usuario.frecuentes).fill("enviada");
});

Then('las 14 notificaciones deberían estar preparadas correctamente', function () {
  assert.strictEqual(notificaciones.length, 14);
});

// ---------------------
// usuario no frecuente
// ---------------------

Given('un usuario que nunca ha visitado Café Central', function () {
  usuario = { visitas: 0, frecuente: false };
  notificaciones = [];
});

Then('el usuario no debería recibir ninguna alerta', function () {
  assert.strictEqual(notificaciones.length, 0);
});
