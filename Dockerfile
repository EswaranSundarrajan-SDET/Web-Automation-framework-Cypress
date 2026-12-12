FROM cypress/included:14.5.0
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ENTRYPOINT ["npm","run","test:all"]
