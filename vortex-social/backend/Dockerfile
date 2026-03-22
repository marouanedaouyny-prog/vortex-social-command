FROM node:20-alpine

WORKDIR /app

RUN apk add --no-cache prisma

COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci --only=production

RUN npx prisma generate

EXPOSE 3001

ENV NODE_ENV=production

CMD ["node", "dist/index.js"]
