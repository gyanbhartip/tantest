# Base stage - common dependencies
FROM node:25-alpine3.23 AS base

WORKDIR /app

# Copy package files
COPY package.json ./
COPY pnpm-workspace.yaml ./
COPY pnpm-lock.yaml* ./

# Install pnpm
RUN npm i -g corepack@latest --force && corepack enable pnpm

# Install dependencies
RUN pnpm install

# Development stage - for docker-compose.yml
FROM base AS development

EXPOSE 3000

# No COPY needed here - source files will be mounted as volumes
CMD ["pnpm", "dev", "--host", "0.0.0.0", "--port", "3000"]

# Production stage - for docker-compose-prod.yml
FROM base AS production

# Copy source files
COPY . .

# Build the application
RUN pnpm build

EXPOSE 4173

CMD ["pnpm", "preview", "--host", "0.0.0.0", "--port", "4173"]