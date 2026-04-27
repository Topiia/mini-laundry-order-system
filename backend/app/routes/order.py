from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Optional
from app.database import get_db
from app.schemas.order import OrderCreate, StatusUpdate
from app.services import order_service

router = APIRouter(
    prefix="/orders",
    tags=["orders"]
)

@router.post("")
def create_order(order_data: OrderCreate, db: Session = Depends(get_db)):
    order = order_service.create_order(db, order_data)
    return {
        "order_id": order.id,
        "total_amount": order.total_amount,
        "status": order.status
    }

@router.patch("/{order_id}/status")
def update_status(order_id: int, status_update: StatusUpdate, db: Session = Depends(get_db)):
    order = order_service.update_order_status(db, order_id, status_update.status)
    return {
        "message": "Status updated",
        "order_id": order.id,
        "new_status": order.status
    }

@router.delete("/{order_id}")
def delete_order(order_id: int, db: Session = Depends(get_db)):
    order_service.delete_order(db, order_id)
    return {
        "message": "Order deleted",
        "order_id": order_id
    }

@router.get("")
def get_orders(
    status: Optional[str] = None,
    customer_name: Optional[str] = None,
    phone: Optional[str] = None,
    db: Session = Depends(get_db)
):
    orders = order_service.get_orders(
        db, 
        status=status, 
        customer_name=customer_name, 
        phone=phone
    )
    
    return [
        {
            "id": order.id,
            "customer_name": order.customer_name,
            "phone": order.phone,
            "status": order.status,
            "total_amount": order.total_amount,
            "created_at": order.created_at,
            "items": [
                {
                    "garment_type": item.garment_type,
                    "quantity": item.quantity,
                    "price_per_item": item.price_per_item
                }
                for item in order.items
            ]
        }
        for order in orders
    ]
