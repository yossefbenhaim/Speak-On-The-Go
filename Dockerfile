FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html pricing.html /usr/share/nginx/html/

EXPOSE 80
