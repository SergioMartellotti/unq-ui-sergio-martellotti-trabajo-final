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

## Variables de entorno

Es necesario crear un archivo `.env` en la raíz del proyecto (al lado de `package.json`) con la URL de la API de la cátedra que valida las palabras:

```
VITE_WORD_API_URL=https://word-api-hmlg.vercel.app/api
```

La forma más rápida es copiar el ejemplo que ya viene en el repo:

```
cp .env.example .env
```

(En Windows con PowerShell: `Copy-Item .env.example .env`).

**Si falta el `.env` o la variable, la aplicación no levanta**: `npm run dev` y `npm run build` se detienen con un mensaje que indica qué variable falta. El `.env` no se sube al repositorio; solo se sube `.env.example` como referencia.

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
