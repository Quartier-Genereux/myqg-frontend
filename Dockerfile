# Build stage
FROM node:24-alpine AS builder

WORKDIR /app

# Enable pnpm
RUN corepack enable

# Install dependencies
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Build application
COPY . .

ARG VITE_API_URL
ARG VITE_API_TOKEN_KEY=token

ENV VITE_API_URL=${VITE_API_URL}
ENV VITE_API_TOKEN_KEY=${VITE_API_TOKEN_KEY}

RUN pnpm build


# Production stage
FROM nginx:alpine AS production

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]