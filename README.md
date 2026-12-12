# Práctica final DevOps: CI/CD con GitHub

Aplicación web mínima en Node.js que responde **¡Hola, mundo!**. El pipeline instala dependencias, ejecuta pruebas, publica la imagen en Docker Hub y, cuando se configura Render, solicita el despliegue de producción.

## Ejecutar localmente

Requiere Node.js 20 o superior.

```bash
npm ci
npm test
npm start
```

Abre `http://localhost:3000`. El endpoint `GET /health` devuelve `{"status":"ok"}`.

## Ejecutar con Docker

```bash
docker build -t hola-mundo-devops .
docker run --rm -p 3000:3000 hola-mundo-devops
```

## Configurar GitHub Actions y Docker Hub

1. Crea un repositorio **público** en GitHub llamado `hola-mundo-devops` y sube esta carpeta a la rama `main`.
2. Crea en Docker Hub un repositorio público llamado `hola-mundo-devops`.
3. En GitHub, abre **Settings → Secrets and variables → Actions** y agrega:
   - `DOCKERHUB_USERNAME`: tu usuario de Docker Hub.
   - `DOCKERHUB_TOKEN`: un access token de Docker Hub con permiso de escritura.
4. Cada push a `main` ejecuta las pruebas y publica `usuario/hola-mundo-devops:latest` y una etiqueta con el SHA corto del commit.

## Configurar el despliegue en Render

1. Después de que el primer workflow publique la imagen, crea un servicio web en Render usando **Deploy an existing image** y la imagen pública `docker.io/USUARIO_DOCKERHUB/hola-mundo-devops:latest`.
2. Configura el puerto `3000`. La aplicación escucha el valor de `PORT` que Render proporciona.
3. En el panel del servicio, crea un **Deploy Hook** y copia su URL.
4. Agrega en los secretos de Actions el secreto `RENDER_DEPLOY_HOOK` con esa URL.
5. Ejecuta el workflow **CI/CD** mediante **Run workflow** para desplegar la imagen ya publicada. Los siguientes pushes publican la nueva imagen y luego activan el hook de Render para que la descargue.

El hook es secreto: guárdalo solo en GitHub Actions Secrets. Si todavía no existe, el workflow omite el paso de despliegue y conserva las pruebas y la publicación de imagen.

## Archivos principales

- `src/server.js`: servidor web y endpoint de salud.
- `test/server.test.js`: pruebas HTTP.
- `Dockerfile`: imagen de producción.
- `.github/workflows/ci-cd.yml`: pipeline CI/CD.
