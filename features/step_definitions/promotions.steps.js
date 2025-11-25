const { Given, When, Then } = require("@cucumber/cucumber");
const assert = require("assert");

let restauranteAutorizado = false;
let usuarioActivo = false;
let usuarioSesionIniciada = false;
let notificacionesActivas = false;
let promocionCreada = false;
let promocionVisible = false;
let errorEnRegistro = false;
let pushEnviado = false;
let usuarioAbreApp = false;

// ---------------------------
//   PRECONDICIONES
// ---------------------------

Given("existe un restaurante autorizado", function () {
  restauranteAutorizado = true;
});

Given("existe un usuario con cuenta activa", function () {
  usuarioActivo = true;
});

Given("el usuario no ha iniciado sesión", function () {
  usuarioSesionIniciada = false;
});

Given("el usuario está autenticado", function () {
  usuarioSesionIniciada = true;
});

Given("tiene las notificaciones activadas", function () {
  notificacionesActivas = true;
});

Given("una promoción fue creada exitosamente", function () {
  promocionCreada = true;
  promocionVisible = true;
});

Given("el administrador publicó una promoción", function () {
  promocionCreada = true;
});

// Error en el sistema
Given("ocurrió un error al guardar en el sistema", function () {
  errorEnRegistro = true;
  promocionVisible = false;
});

// ---------------------------
//       ACCIONES
// ---------------------------

When("el administrador publica una promoción válida", function () {
  if (!restauranteAutorizado) throw new Error("Restaurante no autorizado");

  promocionCreada = true;

  // Solo se envía push si:
  // - user inició sesión
  // - tiene notificaciones activadas
  if (usuarioSesionIniciada && notificacionesActivas) {
    pushEnviado = true;
  } else {
    pushEnviado = false;
  }

  if (!errorEnRegistro) {
    promocionVisible = true;
  }
});

When("el administrador publica una promoción llamada {string}", function (promo) {
  promocionCreada = true;
  promocionVisible = true;

  if (usuarioSesionIniciada && notificacionesActivas) {
    pushEnviado = true;
  }
});

When("el usuario abre la app", function () {
  usuarioAbreApp = true;
});

// ---------------------------
//      RESULTADOS
// ---------------------------

Then("el usuario no debería recibir una notificación push", function () {
  assert.strictEqual(pushEnviado, false);
});

Then("la promoción debería mostrarse en la sección {string}", function (seccion) {
  assert.strictEqual(promocionVisible, true);
});

Then("la promoción no debería aparecer en la sección {string}", function (seccion) {
  assert.strictEqual(promocionVisible, false);
});

Then(
  'el usuario debería recibir una notificación que dice "{string}"',
  function (mensaje) {
    assert.strictEqual(pushEnviado, true);
  }
);
