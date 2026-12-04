FROM node:22 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN HTTP_PROXY= HTTPS_PROXY= http_proxy= https_proxy= npm ci --no-audit --no-fund
RUN node ./node_modules/cn-font-split/dist/cli.js i default
COPY . .
RUN npm run build-only

FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80