/// <reference types="cypress" />

/**
 * Pruebas de servicios REST de https://www.demoblaze.com/
 *
 *   Signup: POST https://api.demoblaze.com/signup
 *   Login:  POST https://api.demoblaze.com/login
 *
 * Casos cubiertos:
 *   1. Crear un nuevo usuario en signup
 *   2. Intentar crear un usuario ya existente
 *   3. Usuario y password correcto en login
 *   4. Usuario y password incorrecto en login
 *   5. (extra) Usuario inexistente en login
 *
 * Nota: el frontend de demoblaze envia el password codificado en Base64.
 * Aqui replicamos ese comportamiento usando btoa() para que signup y login
 * sean consistentes entre si.
 */

describe('Demoblaze API REST - Signup & Login', () => {
  // Usuario unico por ejecucion para que el caso "nuevo usuario" siempre aplique.
  const username = `qa_user_${Date.now()}`
  const passwordPlano = 'Password123'
  const password = btoa(passwordPlano) // Base64, igual que el frontend

  // ---- Entradas (datos de prueba) ----
  // username  -> usuario unico generado en tiempo de ejecucion
  // password  -> 'Password123' codificado en Base64

  it('Caso 1 - Signup: crea un nuevo usuario', () => {
    cy.request({
      method: 'POST',
      url: '/signup',
      body: { username, password },
      failOnStatusCode: false,
    }).then((res) => {
      cy.log('SALIDA signup nuevo: ' + JSON.stringify(res.body))
      // Salida real: status 200 y cuerpo vacio "" => registro exitoso.
      expect(res.status).to.eq(200)
      expect(res.body).to.eq('')
    })
  })

  it('Caso 2 - Signup: usuario ya existente devuelve error', () => {
    cy.request({
      method: 'POST',
      url: '/signup',
      body: { username, password },
      failOnStatusCode: false,
    }).then((res) => {
      cy.log('SALIDA signup existente: ' + JSON.stringify(res.body))
      // Salida real: status 200 con mensaje de error.
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property(
        'errorMessage',
        'This user already exist.'
      )
    })
  })

  it('Caso 3 - Login: usuario y password correctos', () => {
    cy.request({
      method: 'POST',
      url: '/login',
      body: { username, password },
      failOnStatusCode: false,
    }).then((res) => {
      cy.log('SALIDA login correcto: ' + JSON.stringify(res.body))
      // Salida real: status 200 y string "Auth_token: <token>".
      expect(res.status).to.eq(200)
      expect(res.body).to.be.a('string')
      expect(res.body).to.contain('Auth_token:')
    })
  })

  it('Caso 4 - Login: password incorrecto', () => {
    cy.request({
      method: 'POST',
      url: '/login',
      body: { username, password: btoa('passwordIncorrecto') },
      failOnStatusCode: false,
    }).then((res) => {
      cy.log('SALIDA login pass incorrecto: ' + JSON.stringify(res.body))
      // Salida real: status 200 con mensaje "Wrong password.".
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('errorMessage', 'Wrong password.')
    })
  })

  it('Caso 5 (extra) - Login: usuario inexistente', () => {
    cy.request({
      method: 'POST',
      url: '/login',
      body: { username: `no_existe_${Date.now()}`, password },
      failOnStatusCode: false,
    }).then((res) => {
      cy.log('SALIDA login usuario inexistente: ' + JSON.stringify(res.body))
      // Salida real: status 200 con mensaje "User does not exist.".
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('errorMessage', 'User does not exist.')
    })
  })
})
