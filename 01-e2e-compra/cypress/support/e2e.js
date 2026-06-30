// Soporte global para las pruebas E2E.

// Demoblaze usa alert() nativo del navegador al agregar productos al carrito
// ("Product added"). Cypress acepta los alert automaticamente, pero capturamos
// el texto para poder validarlo y evitar que un alert no controlado falle el test.
Cypress.on('window:alert', (text) => {
  // Se registra el mensaje del alert en el log de Cypress.
  Cypress.log({ name: 'alert', message: text })
})

// La pagina genera errores de JS de terceros que no afectan el flujo de compra.
// Evitamos que esas excepciones no relacionadas hagan fallar la prueba.
Cypress.on('uncaught:exception', () => false)
