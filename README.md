# Online Store Platform 🛒

A full-stack e-commerce web application that provides a seamless shopping experience. Users can browse categorized products, securely authenticate their accounts, manage their shopping carts dynamically, and place orders through a robust and responsive interface.

## 🚀 Tech Stack

**Frontend:**
- React (built with Vite)
- Tailwind CSS (for styling and responsive design)
- JavaScript

**Backend:**
- Java
- Spring Boot
- Spring Security (JWT for stateless authentication)
- Spring Data JPA / Hibernate

**Database & Infrastructure:**
- MySQL (Dockerized for local development)
- H2 Database (for isolated integration testing)
- Maven (Dependency Management)

## ✨ Features

- **User Authentication:** Secure registration and login flows using JWT (JSON Web Tokens).
- **Product Catalog:** Browse a seeded catalog of items neatly organized into various categories.
- **Cart Management:** Dynamically add items to the cart, adjust quantities, and remove products seamlessly.
- **Order Processing:** Securely check out and convert cart contents into placed orders.
- **Global Error Handling:** Industry-standard structured JSON error payloads for graceful failure handling.
- **Testing Subsystem:** Robust unit testing configured to hit a temporary in-memory database preventing collision with persistent data.

## 🛠️ Setup and Installation

### Prerequisites
Before you begin, ensure you have the following installed on your machine:
- **Java 17+**
- **Maven**
- **Node.js & npm**
- **Docker Desktop**

### 1. Database Setup
The application requires a MySQL database. Spin it up using the provided Docker Compose file:
```bash
docker-compose up -d
```

### 2. Backend Setup
Navigate to the root directory `project1` and launch the Spring Boot application:
```bash
# Build the project
mvn clean install

# Run the backend server (starts on port 9090)
mvn spring-boot:run
```

### 3. Frontend Setup
Open a new terminal, navigate to the `frontend` folder, install the dependencies, and start the Vite development server:
```bash
cd frontend

# Install node modules
npm install

# Start the frontend
npm run dev
```

### 4. Usage
Once everything is running, open your browser and navigate to:
**`http://localhost:5173`**

You can register a new account and start exploring the store!
