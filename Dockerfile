# Puppeteer + Chrome + Node 22 image
FROM apify/actor-node-puppeteer-chrome:22

# Set working directory
WORKDIR /usr/src/app

# Switch to root (default is user 1000 in this base image)
USER root

# Copy only package.json files first (for caching)
COPY package*.json ./

# Install dependencies as root
RUN npm install --omit=dev --no-optional \
    && echo "Installed NPM packages:" \
    && (npm list --omit=dev --all || true) \
    && echo "Node.js version:" \
    && node --version \
    && echo "NPM version:" \
    && npm --version \
    && rm -r ~/.npm

# Copy source code
COPY . ./

# Fix ownership so Apify user can run the app
RUN chown -R 1000:1000 /usr/src/app

# Switch back to Apify user for runtime
USER 1000

# Start actor
CMD ["npm", "start", "--silent"]
