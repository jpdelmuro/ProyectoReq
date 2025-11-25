Feature: Actualización de menú de restaurante frecuente
  Como usuario frecuente de ciertos restaurantes dentro de ConviveITESO
  quiero recibir notificaciones cuando actualicen su menú
  para mantenerme informado sobre nuevos platillos o cambios relevantes.

  # -----------------------------------------------------
  #  SCENARIOS – estilo FRIENDS
  # -----------------------------------------------------

  Scenario: The One Where the User Gets Marked as Frequent
    Given un usuario ha visitado 5 veces el restaurante
    When el sistema evalúa la frecuencia
    Then el usuario debería ser marcado como frecuente

  Scenario: The One Where the Casual User Gets Ignored
    Given un usuario ha visitado solo 1 vez el restaurante
    When el sistema evalúa la frecuencia
    Then el usuario no debería ser marcado como frecuente

  Scenario: The One Where Notifications Are Delivered
    Given un usuario frecuente con notificaciones activadas
    And el restaurante actualiza su menú con "Nuevo frappé disponible en Terrible Juan"
    When el sistema genera la notificación
    Then el usuario debería recibir un push con "Nuevo frappé disponible en Terrible Juan"

  Scenario: The One Where Notifications Are Muted
    Given un usuario frecuente con notificaciones desactivadas
    And el restaurante actualiza su menú con "Nuevo frappé disponible en Terrible Juan"
    When el sistema genera la notificación
    Then no debería enviarse un push al usuario
    And el sistema debería registrar el evento sin notificación

  Scenario: The One Where the Menu Goes Down
    Given un restaurante elimina un platillo llamado "Ensalada César"
    When el sistema registra el cambio
    Then el evento debería guardarse como actualización "baja"

  Scenario: The One With the Menu Upgrade
    Given un restaurante agrega un platillo nuevo llamado "Pasta Alfredo"
    When el sistema registra el cambio
    Then el evento debería guardarse como actualización "alta"

  Scenario: The One Where a Crowd Gets Notified
    Given 14 usuarios frecuentes del restaurante Café Central
    And el restaurante actualiza su menú con "Nuevo frappé de caramelo"
    When el sistema genera las notificaciones
    Then las 14 notificaciones deberían estar preparadas correctamente

  Scenario: The One Where the Newbie Gets Nothing
    Given un usuario que nunca ha visitado Café Central
    And el restaurante actualiza su menú con "Nuevo frappé de caramelo"
    When el sistema genera la notificación
    Then el usuario no debería recibir ninguna alerta
