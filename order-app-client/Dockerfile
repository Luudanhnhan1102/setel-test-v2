# base image
FROM node:16-alpine as builder

# cd & create `order-app-client` folder in container
WORKDIR /usr/src/order-app-client

# copy file package.json & package.json lock to container
COPY package*.json ./

# install dependency in container
RUN npm install

# copy folder from host to container
COPY . .

# expose port of container
EXPOSE 3000

RUN npm run build

# Production
FROM nginx:stable-alpine

COPY --from=builder /usr/src/order-app-client/build /app/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]