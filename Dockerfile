# ---------- Stage 1: build the site with Hugo ----------
FROM python:3.13-slim AS build
# Hugo version this site was tested with. Installed from PyPI so no
# extra download hosts are needed.
ARG HUGO_VERSION=0.172.0
RUN pip install --no-cache-dir "hugo==${HUGO_VERSION}"
WORKDIR /src
COPY . .
RUN hugo --minify --gc

# ---------- Stage 2: serve the static files with nginx ----------
FROM nginx:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/public /usr/share/nginx/html
EXPOSE 80
