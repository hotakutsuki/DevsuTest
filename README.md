# devsu — Pruebas automatizadas con Cypress.io

Repositorio con dos ejercicios de automatización sobre
[demoblaze.com](https://www.demoblaze.com/), implementados con **Cypress.io**.

Cada ejercicio es un proyecto independiente (con su propio `package.json`),
dentro de este mismo repositorio.

## Proyectos

| Carpeta | Ejercicio | Descripción |
|---|---|---|
| [`01-e2e-compra/`](./01-e2e-compra) | E2E | Flujo de compra: agregar dos productos, ver el carrito, completar el formulario y finalizar la compra. |
| [`02-api-rest/`](./02-api-rest) | API REST | Pruebas de los servicios `signup` y `login` (`api.demoblaze.com`). |

Cada proyecto incluye:

- `ready.txt` — instrucciones paso a paso de ejecución.
- `conclusiones.txt` — hallazgos y conclusiones del ejercicio.

## Ejecución rápida

```bash
# Proyecto 1 - E2E
cd 01-e2e-compra
npm install
npm run cypress:run

# Proyecto 2 - API REST
cd 02-api-rest
npm install
npm run cypress:run
```

> Requisitos: Node.js 18+ y conexión a internet (las pruebas corren contra
> los sitios reales de demoblaze).
