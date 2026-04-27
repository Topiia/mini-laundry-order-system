from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.services import order_service

router = APIRouter(
    prefix="/dashboard",
    tags=["dashboard"]
)

@router.get("")
def get_dashboard(db: Session = Depends(get_db)):
    return order_service.get_dashboard_data(db)
