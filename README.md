# LATAM Perú

Landing profesional de rutas, destinos y información de vuelos LATAM desde el Perú.

Incluye fotos de destinos, fichas de ruta con aeropuerto, duración referencial y distancia, cabinas, información para volar, preguntas frecuentes y páginas legales.

Los horarios y las tarifas se confirman al reservar en [latam.com](https://www.latam.com/es_pe/).

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Abre el servidor de desarrollo en el puerto que indique la terminal.

## Producción

```bash
npm run build
npm start
```

El comando `npm start` usa el puerto de la variable `PORT`. Si no existe, usa el puerto 3000.

Si publicas el sitio en un dominio propio, define `SITE_URL` con esa dirección para el sitemap.

## Subir a GitHub

1. Crea un repositorio vacío en GitHub.
2. En la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Landing LATAM Peru"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```

No subas `node_modules` ni `.next`. Esas carpetas ya están en `.gitignore`.

## Desplegar en Render

1. Entra a [Render](https://render.com) y crea un **Web Service**.
2. Conecta el repositorio de GitHub.
3. Usa estos valores:
   - Runtime: `Node`
   - Build Command: `npm ci && npm run build`
   - Start Command: `npm start`
   - Node: `22`
4. En **Environment**, agrega `TELEGRAM_BOT_TOKEN` y `TELEGRAM_CHAT_ID`.
5. Publica el servicio. Render asigna el puerto automáticamente.

El archivo `render.yaml` deja esa misma configuración lista si prefieres crear el servicio desde un Blueprint.

## Avisos de visitas por Telegram

Cada entrada a una página envía un mensaje con la IP, el país en bandera y el dispositivo: celular o PC, más el sistema si es iOS o Android.

1. En Telegram abre `@BotFather`, crea un bot y copia el token.
2. Escríbele un mensaje a tu bot.
3. Abre `https://api.telegram.org/botTU_TOKEN/getUpdates` y copia el número `chat.id`.
4. En Render, guarda esos dos valores como `TELEGRAM_BOT_TOKEN` y `TELEGRAM_CHAT_ID`.

Si esas variables no están configuradas, la página sigue funcionando y no envía avisos.
