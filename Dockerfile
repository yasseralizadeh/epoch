# Hosting only: how affectionatealien.ai/epoch/ is served. Railway builds
# this on every push to main. The website passes /epoch/ through to this
# server, which serves dist/ and nothing else (render/, media/ archives
# and this file stay private). App files are untouched by it.
FROM python:3.12-alpine AS media
WORKDIR /build
COPY . .
RUN python3 -I prepare.py

FROM caddy:2-alpine
COPY --from=media /build/dist /srv
COPY Caddyfile /etc/caddy/Caddyfile
