# Palabras Encadenadas

Trabajo Final Integrador de Construcción de Interfaces de Usuario (UNQ, 2°C 2026).

Juego hecho con React: hay que formar la cadena más larga posible de palabras en español, donde cada palabra empieza con la última letra de la anterior, antes de que se acabe el tiempo del turno.

## Requisitos

- [Node.js](https://nodejs.org/) en su versión LTS (incluye npm).
- [Git](https://git-scm.com/).

## Cómo descargar e instalar

```
git clone https://github.com/SergioMartellotti/unq-ui-sergio-martellotti-trabajo-final.git
cd unq-ui-sergio-martellotti-trabajo-final
npm install
```

## Cómo ejecutarlo localmente

```
npm run dev
```

Y abrir en el navegador la dirección que muestra la consola (por defecto http://localhost:5173).

### Otros comandos

| Comando | Qué hace |
|---|---|
| `npm test` | Corre los tests una vez. |
| `npm run test:watch` | Corre los tests y los repite al guardar cambios. |
| `npm run lint` | Revisa el código con ESLint. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve la versión de producción generada con `build`. |

> En Windows, si PowerShell muestra el error *"la ejecución de scripts está deshabilitada"*, usar `npm.cmd` en lugar de `npm` (por ejemplo `npm.cmd run dev`).

## Tecnologías

- React + TypeScript, con Vite.
- React Router.
- Tailwind CSS.
- Vitest + Testing Library.

Las palabras se validan con la API de la cátedra: `https://word-api-hmlg.vercel.app/api/validate?word=<palabra>`.
