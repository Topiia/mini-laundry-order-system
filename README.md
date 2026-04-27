# Mini Laundry Order Management System

A minimal, robust, and full-stack order management system for a laundry business. 

Built with **FastAPI** (Python) for the backend and **React + Tailwind CSS** (Vite) for the frontend, focusing on clean architecture, simplicity, and efficiency without unnecessary abstractions.

---

## 🚀 Features

- **Create Orders**: Input customer details and select multiple garments dynamically. Built-in basic duplicate prevention logic.
- **Manage Orders**: View a comprehensive list of all orders with inline filtering by customer name, phone number, and status.
- **Status Updates**: Quickly transition orders through stages (`RECEIVED` ➔ `PROCESSING` ➔ `READY` ➔ `DELIVERED`).
- **Dashboard Analytics**: Real-time statistics on total orders, revenue, and distribution of order statuses.
- **RESTful API**: Clean, standard endpoints returning JSON data.

## 🛠 Tech Stack

**Backend:**
- **FastAPI**: High-performance, easy-to-use web framework.
- **SQLAlchemy (SQLite)**: ORM for database management (no async complexity).
- **Pydantic**: Data validation and schema definition.

**Frontend:**
- **React 18**: Component-based UI.
- **Vite**: Lightning-fast build tool.
- **Tailwind CSS**: Utility-first CSS framework for rapid UI styling.
- **React Router v6**: Client-side routing.

---

## ⚙️ Local Setup & Installation

### 1. Backend Setup

Open a terminal and navigate to the `backend` directory:

```bash
cd backend
```

Create and activate a virtual environment:

**Windows:**
```powershell
python -m venv venv
.\venv\Scripts\activate
```
**macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

Install dependencies and run the server:
```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API will be available at `http://127.0.0.1:8000`. You can view the interactive Swagger docs at `http://127.0.0.1:8000/docs`.

### 2. Frontend Setup

Open a new terminal and navigate to the `frontend` directory:

```bash
cd frontend
```

Install dependencies and start the development server:
```bash
npm install
npm run dev
```

The application will be running at `http://localhost:5173` (or the port specified by Vite in the terminal output).

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/orders` | Create a new order with items. |
| `GET` | `/orders` | Fetch orders (supports `status`, `customer_name`, `phone` filters). |
| `PATCH`| `/orders/{id}/status`| Update the status of an order. |
| `DELETE`|`/orders/{id}` | Delete an order and its associated items. |
| `GET` | `/dashboard` | Fetch high-level revenue and status statistics. |

## 📐 Architecture Constraints Followed
- No Redux or complex global state management in React.
- Minimal components relying strictly on standard `fetch` API.
- Backend avoids class-based services or heavy repository patterns.
- Clear separation of concerns: `main.py`, `database.py`, `models`, `schemas`, `routes`, and `services`.
