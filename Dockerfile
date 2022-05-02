FROM ubuntu:20.04

# Install extra packages
RUN apt-get update -y \
    && apt install curl -y \
    && apt install curl -y \
    && curl -sL https://deb.nodesource.com/setup_16.x | bash - \
    && apt -y install nodejs
