#!/bin/sh

SSL_DIR=/etc/nginx/ssl
CERT_FILE=$SSL_DIR/nginx-selfsigned.crt
KEY_FILE=$SSL_DIR/nginx-selfsigned.key

if [ ! -f "$CERT_FILE" ] || [ ! -f "$KEY_FILE" ]; then
  echo "Generating self-signed certificate..."
  openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
    -keyout "$KEY_FILE" \
    -out "$CERT_FILE" \
    -subj "/C=IR/ST=Tehran/L=Tehran/O=ResearchYar/OU=KHU/CN=localhost"
fi

exec "$@"
