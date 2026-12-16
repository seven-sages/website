FROM ghcr.io/pnpm/pnpm:12.21.0

RUN pnpm runtime set node 22.23.5 -g

WORKDIR /app

# Copy package files first for better layer caching
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm install --frozen-lockfile

COPY . .

EXPOSE 3000

ENV NUXT_HOST=0.0.0.0

CMD ["pnpm", "dev"]
