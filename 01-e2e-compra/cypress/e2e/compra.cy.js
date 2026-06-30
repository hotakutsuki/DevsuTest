/// <reference types="cypress" />

/**
 * Prueba E2E - Flujo de compra en https://www.demoblaze.com/
 *
 * Pasos cubiertos:
 *   1. Agregar dos productos al carrito
 *   2. Visualizar el carrito
 *   3. Completar el formulario de compra
 *   4. Finalizar la compra
 */

describe('Demoblaze - Flujo de compra E2E', () => {
  // Dos productos a comprar (nombres tal como aparecen en la pagina de inicio).
  const productoUno = 'Samsung galaxy s6'
  const productoDos = 'Nokia lumia 1520'

  /**
   * Agrega un producto al carrito a partir de su nombre.
   * - Vuelve a la home, abre el detalle del producto y pulsa "Add to cart".
   * - Valida el alert nativo "Product added" antes de continuar.
   */
  function agregarProducto(nombre) {
    const alertStub = cy.stub().as(`alert_${nombre}`)
    cy.on('window:alert', alertStub)

    cy.visit('/')
    cy.contains('.hrefch', nombre, { timeout: 12000 }).click()

    // El detalle del producto debe corresponder al producto seleccionado.
    cy.get('.name', { timeout: 12000 }).should('contain', nombre)

    cy.contains('a.btn-success', 'Add to cart').click()

    // Confirmamos que la pagina emitio el alert de confirmacion.
    cy.wrap(alertStub, { timeout: 12000 }).should(
      'have.been.calledWith',
      'Product added.'
    )
  }

  it('Compra dos productos y finaliza el pedido correctamente', () => {
    // 1. Agregar dos productos al carrito.
    agregarProducto(productoUno)
    agregarProducto(productoDos)

    // 2. Visualizar el carrito y verificar que ambos productos estan presentes.
    cy.visit('/cart.html')
    cy.get('#tbodyid', { timeout: 12000 })
      .find('tr.success')
      .should('have.length', 2)
    cy.get('#tbodyid').should('contain', productoUno)
    cy.get('#tbodyid').should('contain', productoDos)

    // El total del carrito debe ser mayor a 0.
    cy.get('#totalp').invoke('text').then((total) => {
      expect(Number(total)).to.be.greaterThan(0)
    })

    // 3. Completar el formulario de compra.
    cy.contains('button', 'Place Order').click()
    cy.get('#orderModal', { timeout: 12000 }).should('be.visible')

    cy.get('#name').type('Juan Perez')
    cy.get('#country').type('Ecuador')
    cy.get('#city').type('Quito')
    cy.get('#card').type('4111111111111111')
    cy.get('#month').type('12')
    cy.get('#year').type('2026')

    // 4. Finalizar la compra.
    cy.contains('#orderModal button', 'Purchase').click()

    // Validar el mensaje de confirmacion (SweetAlert).
    cy.get('.sweet-alert', { timeout: 12000 })
      .should('be.visible')
      .and('contain', 'Thank you for your purchase!')

    // El recibo debe mostrar el nombre y un importe.
    cy.get('.sweet-alert p.lead').invoke('text').then((recibo) => {
      expect(recibo).to.contain('Juan Perez')
      expect(recibo).to.contain('Amount')
    })

    // Cerrar el modal de confirmacion.
    cy.get('.sweet-alert .confirm').click()
  })
})
