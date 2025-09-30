FROM node:22

WORKDIR /usr/src/app

COPY package*.json tsconfig.json ./

RUN npm install

COPY ./src ./src

RUN npm run build

EXPOSE 4001

CMD [ "node", "dist/index.js" ]