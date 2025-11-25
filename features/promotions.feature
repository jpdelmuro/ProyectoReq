Feature: Alertas de promociones

  Scenario: The One Where the User Misses the Notification
    Given existe un restaurante autorizado
    And existe un usuario con cuenta activa
    Given el usuario no ha iniciado sesión
    When el administrador publica una promoción válida
    Then el usuario no debería recibir una notificación push

  Scenario: The One Where the Promotion Appears Instantly
    Given existe un restaurante autorizado
    And existe un usuario con cuenta activa
    Given una promoción fue creada exitosamente
    When el usuario abre la app
    Then la promoción debería mostrarse en la sección "Promociones"

  Scenario: The One Where the Promotion Doesn't Show Up
    Given existe un restaurante autorizado
    And existe un usuario con cuenta activa
    Given el administrador publicó una promoción
    And ocurrió un error al guardar en el sistema
    When el usuario abre la app
    Then la promoción no debería aparecer en la sección "Promociones"
