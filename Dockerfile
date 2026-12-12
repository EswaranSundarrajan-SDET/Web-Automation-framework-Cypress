FROM cypress/included:16.5.1
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ENTRYPOINT ["npm","run","test:all"]
