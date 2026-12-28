FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Where the backend is; needed while building (rewrites in next.config.ts) and while running (proxy.ts)
ARG BACKEND_URL
ENV BACKEND_URL=$BACKEND_URL

RUN npm run build

EXPOSE 3000
CMD ["npm", "run", "start"]