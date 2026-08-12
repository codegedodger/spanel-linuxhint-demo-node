# SPanel LinuxHint Node.js Demo

A small Node.js and Express application created for LinuxHint's ScalaHosting SPanel course:

**From Blank VPS to Production: SSH, Firewall, SSL, Backups and Monitoring**

The application demonstrates a complete Git-to-production workflow on a ScalaHosting Managed Cloud VPS using SPanel.

## Application Routes

- `/` displays the deployment status page.
- `/health` returns application health, version, uptime and timestamp.
- `/test-error` generates a controlled HTTP 500 response for log testing.

## Run Locally

Install the locked dependencies:

    npm ci

Start the application:

    npm start

Then open:

    http://127.0.0.1:3100

Test the health endpoint:

    curl http://127.0.0.1:3100/health

## Environment Variables

The `.env.example` file documents the variables understood by the application:

    PORT=3100
    APP_VERSION=1.0.0

For a temporary local override, provide the variables when starting the application:

    PORT=3200 APP_VERSION=1.0.1 npm start

In production, configure the required values through the hosting environment. Any real `.env` file remains excluded from Git and must never contain publicly committed secrets.

## Deployment

The `.autodeploy` script installs production dependencies using the exact versions recorded in `package-lock.json`.

Application startup and restart are managed separately through SPanel's NodeJS Manager.

## Course Purpose

This is intentionally a small application. The course focuses on the production lifecycle:

- Git-based deployment
- Node.js process management
- Domain and DNS configuration
- HTTPS and SSL
- SSH and firewall controls
- Monitoring and logs
- Backups, updates and rollback
