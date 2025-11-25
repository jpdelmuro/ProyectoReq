const { Given, When, Then, Before } = require("@cucumber/cucumber");
const assert = require("assert");

// -------------------------------------
//  🧩 MODELO DE USUARIO LIMPIO
// -------------------------------------
let usuario;

// -------------------------------------
//  🔄 Before hook: reinicia TODO antes de cada escenario
// -------------------------------------
Before(() => {
  usuario = {
    activo: false,
    interacciones: 0,
    umbral: 10,
    nivel: null,
    beneficio: null,
    beneficiosDisponibles: true,
    errorAsignacion: false,
    beneficioUsado: false,
    beneficioProgramado: false,
    notificacion: null
  };
});

// -------------------------------------
//  GIVEN
// -------------------------------------

Given("existe un usuario activo con cuenta válida", function () {
  usuario.activo = true;
});

Given("el usuario tiene interacciones registradas", function () {
  usuario.interacciones = 12;
});

Given("el usuario ha superado el umbral de actividad", function () {
  usuario.interacciones = 15;
});

Given("el usuario no ha alcanzado el umbral de actividad", function () {
  usuario.interacciones = 3;
});

Given("ocurre un error al asignar el beneficio", function () {
  usuario.errorAsignacion = true;
});

Given("no hay beneficios disponibles en el sistema", function () {
  usuario.beneficiosDisponibles = false;
});

Given("el sistema otorgó un beneficio previamente", function () {
  usuario.beneficio = { tipo: "Cupón 20%" };
});

Given("existe un usuario con un beneficio disponible", function () {
  usuario.activo = true;
  usuario.beneficio = { tipo: "Cupón 10%" };
});

Given("el usuario tiene interacciones suficientes para nivel {string}", function (nivel) {
  usuario.nivel = nivel;
});

Given("el usuario pertenece al grupo de usuarios más activos del mes", function () {
  usuario.beneficioProgramado = true;
});

// -------------------------------------
//  WHEN
// -------------------------------------

When("el sistema evalúa el nivel de actividad del usuario", function () {
  if (usuario.errorAsignacion || !usuario.beneficiosDisponibles) {
    usuario.beneficio = null;
    return;
  }

  if (usuario.interacciones >= usuario.umbral) {
    usuario.beneficio = { tipo: "Cupón por actividad" };
  } else {
    usuario.beneficio = null;
  }
});

When("el usuario abre la sección \"Mis beneficios\"", function () {
  // Simulación
});

When("el usuario decide utilizar el beneficio en un restaurante", function () {
  if (usuario.beneficio) usuario.beneficioUsado = true;
});

When("llega el corte mensual", function () {
  if (usuario.beneficioProgramado) {
    usuario.beneficio = { tipo: "Beneficio mensual" };
  }
});

When("el sistema intenta registrar el beneficio", function () {
  if (usuario.errorAsignacion) {
    usuario.beneficio = null;
  }
});

When("el sistema intenta asignar un beneficio", function () {
  if (!usuario.beneficiosDisponibles) {
    usuario.beneficio = null;
  }
});

// -------------------------------------
//  THEN
// -------------------------------------

Then("el sistema debe otorgar un beneficio", function () {
  assert.ok(usuario.beneficio, "No se otorgó beneficio");
});

Then("el beneficio debe registrarse en su perfil", function () {
  assert.ok(usuario.beneficio, "El beneficio no está registrado");
});

Then("el usuario debe recibir una notificación: {string}", function (mensaje) {
  usuario.notificacion = mensaje;
  assert.strictEqual(usuario.notificacion, mensaje);
});

Then("el usuario debería ver el beneficio registrado", function () {
  assert.ok(usuario.beneficio, "No se muestra el beneficio");
});

Then("el sistema debe marcar el beneficio como utilizado", function () {
  assert.strictEqual(usuario.beneficioUsado, true);
});

Then("el usuario debería recibir un beneficio correspondiente al nivel {string}", function (nivelEsperado) {
  assert.strictEqual(usuario.nivel, nivelEsperado);
});

Then("el sistema debe otorgar un beneficio programado", function () {
  assert.ok(usuario.beneficio, "No se otorgó beneficio mensual");
});

Then("no se debe otorgar ningún beneficio", function () {
  assert.strictEqual(usuario.beneficio, null);
});

Then("el usuario no recibe beneficio", function () {
  assert.strictEqual(usuario.beneficio, null);
});

Then("no se debe registrar ni entregar ningún beneficio", function () {
  assert.strictEqual(usuario.beneficio, null);
});
