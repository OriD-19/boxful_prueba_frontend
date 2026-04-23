# Boxful frontend dashboard

El presente proyecto es una aplicación de Next.js que simula un dashboard conectado a la API de Boxful para la gestión de pedidos y logística. Contiene funcionalidades básicas, como registro y autenticación, así como la creación de nuevos envíos, visualización del historial y exportación de datos en formato CSV.

## Ejecutar el proyecto

1. Clonar el repositorio: 

```bash
git clone
cd boxful-frontend
```

2. Instalar dependencias:

```bash
npm install
```

3. (Opcional) Definir URL base del backend con variable de entorno:

```bash
BOXFUL_API_BASE_URL=http://localhost:3000/api
```

Si no se define, el proyecto usa por defecto `http://localhost:3000/api`.

4. Levantar entorno de desarrollo:

```bash
npm run dev
```

La app se ejecuta en `http://localhost:4000`.

5. Otros comandos útiles:

```bash
npm run lint
npm run build
npm run start
```

## Rutas

### Rutas web

- `/` redirige automáticamente a `/orders/new` si hay sesión activa, o a `/login` si no hay sesión.
- `/login` acceso de usuario.
- `/register` registro de usuario.
- `/orders/new` creación de envío (wizard de 2 pasos).
- `/orders` historial de órdenes (tabla, filtros y exportación CSV).
- `/orders/[id]` detalle de orden.
- `/products` gestión de productos.

## Manejo de Autenticación

La autenticación se basa en cookies HTTP-only:

- `access token` y `refresh token` se guardan en cookies seguras (HTTP-only, `sameSite: lax`).
- El login y registro establecen ambas cookies desde los route handlers de Next.js.
- El refresh se ejecuta mediante `/api/auth/refresh` cuando un request recibe `401`.
- El logout elimina cookies locales y también notifica al backend si hay access token.

Protección de rutas:

- El archivo `proxy.ts` protege rutas privadas (`/dashboard`, `/products`, `/orders`).
- Si no hay sesión, redirige a `/login`.
- Si ya hay sesión e intenta entrar a `/login` o `/register`, redirige a `/orders/new`.

## Notas adicionales

- El historial de órdenes permite exportación CSV desde frontend con las columnas visibles en tabla.
- Si aparece un error de tipo `Could not parse module '[project]/middleware.ts'`, normalmente es caché de `.next` desactualizada. Solución recomendada:
	1. Detener el servidor de desarrollo.
	2. Eliminar la carpeta `.next`.
	3. Levantar nuevamente con `npm run dev`.

