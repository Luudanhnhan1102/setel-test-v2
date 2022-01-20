FROM node:16-alpine

WORKDIR /usr/src/payments

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

CMD [ "node", "dist/main" ]