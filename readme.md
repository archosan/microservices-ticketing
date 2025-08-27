# Microservices Ticketing Application

This is a web application for buying and selling event tickets, built from the ground up using a microservices architecture. The project demonstrates key patterns for building resilient, scalable, and maintainable distributed systems.

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Running the Tests](#running-the-tests)

## Features

- **User Authentication**: Secure user sign-up, sign-in, and sign-out using JWT-based sessions stored in cookies.
- **Ticket Management**: Users can create, view, and update tickets they own.
- **Order Processing**: Users can create orders to purchase available tickets.
- **Concurrency Control**: Implements a versioning system to prevent issues when multiple users try to edit or purchase the same ticket simultaneously.
- **Order Expiration**: Orders are automatically cancelled after a 15-minute window if not paid for.
- **Payment Integration**: A dedicated service to handle credit card payments (e.g., via Stripe).
- **Event-Driven Communication**: Services communicate asynchronously through a NATS Streaming event bus, ensuring loose coupling and high resilience.

## Architecture

The application is composed of several distinct microservices, each running in its own Docker container and managed by Kubernetes.

- **`auth`**: Handles all user-related logic, including authentication and issuing JSON Web Tokens (JWT).
- **`client`**: A server-side rendered React/Next.js application that serves as the user interface.
- **`tickets`**: Manages all CRUD (Create, Read, Update, Delete) operations for tickets.
- **`orders`**: Responsible for creating and managing user orders for tickets.
- **`expiration`**: A worker service that listens for new orders and emits an "order expired" event after a set time.
- **`payments`**: Handles payment processing and marks orders as complete.

Services communicate with each other through a shared event bus (NATS Streaming). This ensures that services are decoupled and can be developed, deployed, and scaled independently.

## Technology Stack

- **Backend**: Node.js, Express, TypeScript
- **Frontend**: Next.js, React
- **Database**: MongoDB
- **Containerization & Orchestration**: Docker, Kubernetes
- **Local Development Workflow**: Skaffold
- **Event Bus / Messaging**: NATS Streaming Server
- **Testing**: Jest & Supertest

## Prerequisites

Before you begin, ensure you have the following installed on your local machine:

- Docker Desktop
- Kubernetes (can be enabled within Docker Desktop)
- Skaffold
- Node.js

You will also need to configure your `/etc/hosts` file to route traffic for `ticketing.dev` to localhost. Add the following line:

```
127.0.0.1 ticketing.dev
```

## Getting Started

1.  **Clone the repository:**

    ```bash
    git clone <your-repository-url>
    cd ticketing
    ```

2.  **Install Ingress-Nginx:**
    This is required for routing traffic from the outside world to the services inside the Kubernetes cluster.

    ```bash
    kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/main/deploy/static/provider/cloud/deploy.yaml
    ```

3.  **Create Kubernetes Secrets:**
    The application requires secrets for the JWT key and Stripe API key.

    ```bash
    # For JWT
    kubectl create secret generic jwt-secret --from-literal=JWT_KEY=mysecretkey

    # For Stripe (if payments service is configured)
    kubectl create secret generic stripe-secret --from-literal=STRIPE_KEY=yourstripekey
    ```

4.  **Run Skaffold:**
    Skaffold will handle building the Docker images, deploying them to your local Kubernetes cluster, and streaming logs.
    ```bash
    skaffold dev
    ```

Once Skaffold is running, you can access the application in your browser at `http://ticketing.dev`. Skaffold will watch for file changes and automatically redeploy services, enabling a fast development loop.

## Running the Tests

Each service contains its own suite of integration and unit tests. To run the tests for a specific service (e.g., the `auth` service):

```bash
cd auth
npm install
npm test
```
