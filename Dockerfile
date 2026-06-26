#####################
# 1. Builder stage (React)
#####################
FROM node:18-alpine AS builder

WORKDIR /opt/app

# Install dependencies
COPY frontend/package.json frontend/package-lock.json* ./
RUN npm install --verbose

# Copy source code and build React app
COPY ./frontend .
RUN npm run build

#####################
# 2. Runtime stage (Nginx)
#####################
FROM nginx:alpine

# Install extra tools if you really need them, 
# otherwise you can remove the RUN apk... line
RUN apk update && apk add --no-cache tzdata openssl \
    && cp /usr/share/zoneinfo/Asia/Tehran /etc/localtime \
    && echo "Asia/Tehran" > /etc/timezone

# Remove default Nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Copy custom Nginx config
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

# Copy React build from builder stage
COPY --from=builder /opt/app/.next /usr/share/nginx/html

# Copy entrypoint script
COPY nginx/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Expose ports
EXPOSE 80 443

ENTRYPOINT ["/entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
