from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.models import order as order_model
from app.routes import order, dashboard

# Create tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Mini Laundry Order API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(order.router)
app.include_router(dashboard.router)

@app.get("/")
def root():
    return {"message": "API is running"}