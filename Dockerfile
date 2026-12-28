FROM node:22-alpine

# install serve for serving static content
RUN yarn global add serve

# make the 'app' folder the current working directory
WORKDIR /app

# copy package.json and yarn.lock
COPY package*.json yarn.lock ./

# install project dependencies
RUN yarn install --frozen-lockfile

# copy project files and folders to the current working directory
COPY . .

# build app for production with minification
RUN yarn build

EXPOSE 8080
CMD ["serve", "-s", "dist", "-l", "8080"]