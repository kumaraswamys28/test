FROM node:alpine 
WORKDIR /app
COPY package*.json .
COPY index.js .
EXPOSE 3000
RUN npm i
CMD ["node","index.js"]