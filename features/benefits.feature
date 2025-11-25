Feature: Obtener beneficios por ser un usuario activo
  Para recompensar al usuario por su actividad en CampusBites,
  el sistema debe calcular interacciones, otorgar beneficios,
  y notificar al usuario cuando obtenga uno nuevo.

  # ------------------------
  # Happy Path
  # ------------------------

  Scenario: The One Where the User Earns a Benefit
    Given existe un usuario activo con cuenta válida
    And el usuario tiene interacciones registradas
    And el usuario ha superado el umbral de actividad
    When el sistema evalúa el nivel de actividad del usuario
    Then el sistema debe otorgar un beneficio
    And el beneficio debe registrarse en su perfil
    And el usuario debe recibir una notificación: "¡Felicidades! Has obtenido un nuevo beneficio."

  Scenario: The One Where the Benefit Appears In The User Profile
    Given existe un usuario activo con cuenta válida
    And el sistema otorgó un beneficio previamente
    When el usuario abre la sección "Mis beneficios"
    Then el usuario debería ver el beneficio registrado

  Scenario: The One Where The User Uses The Benefit
    Given existe un usuario con un beneficio disponible
    When el usuario decide utilizar el beneficio en un restaurante
    Then el sistema debe marcar el beneficio como utilizado

  # ------------------------
  # Alternativas
  # ------------------------

  Scenario: The One With Tier Levels
    Given existe un usuario activo con cuenta válida
    And el usuario tiene interacciones suficientes para nivel "Oro"
    When el sistema evalúa el nivel de actividad del usuario
    Then el usuario debería recibir un beneficio correspondiente al nivel "Oro"

  Scenario: The One With Monthly Benefits
    Given existe un usuario activo con cuenta válida
    And el usuario pertenece al grupo de usuarios más activos del mes
    When llega el corte mensual
    Then el sistema debe otorgar un beneficio programado

  # ------------------------
  # Excepciones
  # ------------------------

  Scenario: The One Where The User Is Not Active Enough
    Given existe un usuario activo con cuenta válida
    And el usuario no ha alcanzado el umbral de actividad
    When el sistema evalúa el nivel de actividad del usuario
    Then no se debe otorgar ningún beneficio

  Scenario: The One Where The System Fails To Assign Benefit
    Given existe un usuario activo con cuenta válida
    And el usuario ha superado el umbral de actividad
    And ocurre un error al asignar el beneficio
    When el sistema intenta registrar el beneficio
    Then el usuario no recibe beneficio

  Scenario: The One With No Benefits Available
    Given existe un usuario activo con cuenta válida
    And el usuario ha superado el umbral de actividad
    And no hay beneficios disponibles en el sistema
    When el sistema intenta asignar un beneficio
    Then no se debe registrar ni entregar ningún beneficio
