# Official Nginx image download karo
FROM nginx:alpine

# Website files Nginx ke default web directory mein copy karo
COPY . /usr/share/nginx/html

# Container port 80 expose karo
EXPOSE 80