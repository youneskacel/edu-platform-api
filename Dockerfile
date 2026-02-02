
FROM --platform=linux/amd64 node:16.20 as builder

WORKDIR /api-server

COPY . .

RUN npm ci || npm i

FROM --platform=linux/amd64 node:16.20

WORKDIR /api-server

COPY --from=builder /api-server/node_modules /api-server/node_modules
COPY . .

RUN npm run build

ENV SERVER_PORT=80

# Encryption key needs to be 32 chars long
ENV ENCRYPTION_KEY="ZydMYrVB9JPFGM3NMhcjeX9eciSoStw3"

EXPOSE 8000

ENTRYPOINT [ "bash", "./docker-entrypoint.sh"]

CMD [ "node", "dist/main.js" ]