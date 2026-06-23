# Product Management System

## Tech Stack

- Angular
- Django REST Framework
- PostgreSQL
- Docker (for PostgreSQL)

---

## Solution Approach

Implemented a role-based product management system with three user roles:

### Staff
- Login to the application
- Add products
- View their own products

### Department Head
- View products belonging to their department

### Admin
- View products from all departments

### Product Creation

A Staff user can create a product with:

- Product Name
- Department
- Availability
- Chances of Return

### Acceptance Prediction

The prediction is automatically calculated:

- If **Availability = High** OR **Chances of Return = High**
  → **Not Acceptable**
- Otherwise
  → **Acceptable**

### Authentication & Authorization

- JWT-based authentication using Django Simple JWT
- Role-based access control implemented in backend APIs
- Angular interceptor used to attach JWT token to requests

---

## Running the Project

### 1. Start PostgreSQL

```bash
cd backend
docker-compose up -d
```

### 2. Run Backend

```bash
cd backend

python -m venv venv
source venv/bin/activate

pip install -r requirements.txt

python manage.py migrate

python manage.py runserver
```

Backend runs at:

```text
http://127.0.0.1:8000
```

### 3. Run Frontend

```bash
cd frontend-client

npm install

ng serve
```

Frontend runs at:

```text
http://localhost:4200
```

---

## APIs

- `POST /api/login/`
- `GET /api/me/`
- `GET /api/products/`
- `POST /api/products/`

---

## Notes

- PostgreSQL is hosted in Docker.
- Angular is implemented using standalone components.
- Product visibility is controlled based on the logged-in user's role.