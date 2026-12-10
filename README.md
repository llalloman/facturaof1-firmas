# OF1 Firmas Electrónicas

Frontend público para solicitar certificados de firma electrónica y consultar
el resultado del pago. Consume el API central de `facturaof1-back`; no mantiene
una base de datos propia. El módulo Django `apps.firmas` conserva solicitudes,
pagos, documentos y reglas de negocio.

La administración de solicitudes, precios, promociones y cupones está en
`of1-admin-web` (`/firmas-electronicas`) y requiere una identidad de plataforma
con el alcance `firmas` (o rol `ADMIN_GLOBAL` / `SUPER_ADMIN`). El API valida
permisos en cada operación.

## Levantar en local

Desde esta carpeta, con Docker Desktop encendido:

```powershell
docker compose --env-file ..\.env config --quiet
docker compose --env-file ..\.env up -d --build
docker compose --env-file ..\.env ps
```

Interfaz: <http://localhost:5179>. API compartida: <http://localhost:18000/api>.
El Compose solo entrega `VITE_API_URL` al build de la interfaz; no copia las
credenciales del backend.

## Build web

```powershell
npm ci
npm run build
```

Ruta pública principal: `/solicitar-firma-electronica`. Los enlaces antiguos a
`/firmas-electronicas` redirigen a la consola de administración.
