# Palabras Encadenadas

Trabajo Final Integrador de Construcción de Interfaces de Usuario (UNQ, 2°C 2026).

Juego hecho con React: hay que formar la cadena más larga posible de palabras en español, donde cada palabra empieza con la última letra de la anterior, antes de que se acabe el tiempo del turno.

## Requisitos

- [Node.js](https://nodejs.org/) 22.12 o superior (incluye npm).
- [Git](https://git-scm.com/).

## Cómo levantar la app por primera vez

### 1. Descargar el proyecto

```
git clone https://github.com/SergioMartellotti/unq-ui-sergio-martellotti-trabajo-final.git
cd unq-ui-sergio-martellotti-trabajo-final
```

### 2. Instalar las dependencias

```
npm install
```

### 3. Crear el archivo `.env`

La app lee su configuración de un archivo `.env` ubicado en la raíz del proyecto, al lado de `package.json`. Ese archivo **no está en el repositorio**, así que hay que crearlo con este contenido:

```
PORT=5173
VITE_WORD_API_URL=https://word-api-hmlg.vercel.app
VITE_WORD_VALIDATE_ROUTE=/api/validate
```

| Variable | Descripción |
|---|---|
| `PORT` | Puerto donde se levanta la app. Con `PORT=5173` queda en http://localhost:5173. |
| `VITE_WORD_API_URL` | URL base (http o https) de la API de la cátedra que valida las palabras. |
| `VITE_WORD_VALIDATE_ROUTE` | Ruta de esa API que valida si una palabra existe. Tiene que empezar con `/`. |

El repositorio trae un archivo `.env.example` con ese mismo contenido, así que alcanza con copiarlo:

```
cp .env.example .env
```

En Windows con PowerShell:

```
Copy-Item .env.example .env
```

**Las tres variables son obligatorias**: si falta alguna o tiene un valor inválido, la app no arranca y el error indica cuál hay que corregir. `npm run build` también exige las dos de la API, porque quedan incluidas en la app compilada (el puerto no lo necesita).

Las variables de la API llevan el prefijo `VITE_` porque las usa el código que corre en el navegador, y Vite solo le pasa las que tienen ese prefijo. No son secretas: cualquiera puede verlas en la app publicada.

### 4. Levantar la app

```
npm run dev
```

La app queda disponible en `http://localhost:<PORT>`. Con el ejemplo anterior, en http://localhost:5173.

## Cómo se juega

- La primera palabra puede ser cualquiera; desde la segunda, cada una tiene que empezar con la última letra de la anterior, existir en el diccionario y no estar repetida.
- Cada letra suma 1 punto. Hay 15 segundos por turno: el tiempo arranca con la primera palabra válida y vuelve a 15 con cada palabra válida.
- Si el tiempo llega a 0, termina la partida. Si el puntaje entra entre los 10 mejores, se guarda con 3 iniciales.

### Decisiones sobre las reglas

- **Mayúsculas y espacios**: no importan (`" Casa "` es `casa`).
- **Tildes**: no cuentan ni para encadenar ni para detectar repetidas: `mamá` encadena con la `a`, y `árbol` y `arbol` son la misma palabra (la API acepta las dos formas, así que las repetidas se controlan en la app).
- **Ñ**: es una letra distinta de la `n`.
- **Validaciones**: repetida y encadenamiento se controlan en la app antes de consultar la API, así el error aparece al instante.
- **Tiempo y API**: si el tiempo llega a 0 mientras se espera la respuesta de la API, la partida termina y esa palabra no cuenta.
- **Ranking**: se guarda en el `localStorage` del navegador. La primera vez arranca con algunos puntajes de ejemplo.

## Cómo correr los tests

```
npm test
```

Corre todos los tests una vez. Con `npm run test:watch` se vuelven a correr solos cada vez que se guarda un archivo.

Los tests no necesitan el `.env` ni conexión a internet: la API de palabras está simulada, así que nunca se le hacen pedidos reales. Están en la carpeta `tests/` y usan Vitest y React Testing Library.

## Otros comandos

| Comando | Qué hace |
|---|---|
| `npm run lint` | Revisa el código con ESLint. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve la versión generada con `build`, en el mismo `PORT`. |

## Problemas frecuentes

**Aparece el error "Variables de entorno faltantes o inválidas"**

El archivo `.env` no existe, no está en la raíz del proyecto, o alguna variable falta o tiene un valor inválido. El error nombra cada variable que hay que corregir. Revisar el paso 3.

Si el archivo parece correcto y se creó desde PowerShell con `echo ... > .env`, puede haber quedado guardado en UTF-16 y las variables no se leen. Hay que crearlo de nuevo con `Copy-Item .env.example .env` o con un editor de texto, guardándolo como UTF-8.

Si se cambia el `.env` con la app levantada, hay que detenerla y volver a ejecutar `npm run dev`.

**El puerto está ocupado**

Si aparece el error *"Port ... is already in use"*, hay otro programa usando ese puerto. La app no cambia de puerto por su cuenta, para respetar `PORT`: hay que cerrar ese programa o elegir otro puerto en el `.env` (por ejemplo `PORT=5174`).

**Al jugar aparece "ERROR: no se pudo conectar con el diccionario"**

La app no pudo comunicarse con la API de palabras: no hay conexión a internet, la API no respondió o `VITE_WORD_API_URL` / `VITE_WORD_VALIDATE_ROUTE` apuntan a otro lado. La palabra no se suma, pero se puede volver a enviar mientras quede tiempo.

**PowerShell dice que "la ejecución de scripts está deshabilitada"**

Usar `npm.cmd` en lugar de `npm` (por ejemplo `npm.cmd run dev`).

## Tecnologías

- React + TypeScript, con Vite.
- React Router.
- Tailwind CSS.
- Vitest + React Testing Library.
