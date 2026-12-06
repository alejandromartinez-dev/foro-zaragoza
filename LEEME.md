# Foro Zaragoza: proyecto Android (demo para el cliente)

App Android con la demo del foro dentro (Capacitor). Los datos se guardan en el móvil: sirve para enseñar cómo se ve y cómo funciona, sin servidor.

## Sacar el APK, opción A: sin instalar nada (GitHub)
1. Crea un repositorio privado en GitHub y sube esta carpeta tal cual.
2. Entra en la pestaña **Actions**, abre **Build APK** y espera unos 5 minutos.
3. Descarga el artefacto **Foro-Zaragoza-APK**: dentro está `app-debug.apk`.

## Sacar el APK, opción B: en tu ordenador
Necesitas Node 20 o superior, JDK 21 y el Android SDK (viene con Android Studio).

    ./build-apk.sh

El APK queda en `android/app/build/outputs/apk/debug/app-debug.apk`.
También puedes abrir la carpeta `android` con Android Studio y pulsar Run.

## Instalarlo en el móvil
Pasa el APK al móvil (WhatsApp, Drive o cable), ábrelo y acepta "instalar apps de origen desconocido".

## Editar la app
Todo el diseño y la lógica están en `www/index.html`. Tras cambiarlo, repite el paso de build.
- Tiempo de rotación de anuncios: constante `AD` (12 segundos).
- Contraseña de administrador de la demo: `12345`.

## Pendiente para la versión de tiendas
- Conectar el servidor (mensajes, fotos y anuncios compartidos entre usuarios).
- Firmar con keystore propio y generar el .aab para Google Play.
- Para App Store hace falta un Mac con Xcode (`npx cap add ios`).
