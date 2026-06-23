ARG NODE_VERSION=26.3.1

FROM node:${NODE_VERSION} AS build
LABEL authors="antonsemenov"

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

FROM node:${NODE_VERSION} AS production

WORKDIR /usr/src/app

RUN apt install curl

COPY package*.json ./
RUN npm ci --only=production

COPY --from=build /usr/src/app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/main"]