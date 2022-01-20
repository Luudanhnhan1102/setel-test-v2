FROM node:16-alpine

WORKDIR /usr/src/orders

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

EXPOSE 8000

CMD [ "node", "dist/main" ]