from fastapi import HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime, timedelta, timezone
from app.models.order import Order, OrderItem
from app.schemas.order import OrderCreate

PRICING = {"Shirt": 50, "Pants": 80, "Saree": 100}
ALLOWED_STATUSES = ["RECEIVED", "PROCESSING", "READY", "DELIVERED"]

def create_order(db: Session, order_data: OrderCreate):
    # Basic duplicate prevention
    five_mins_ago = datetime.now(timezone.utc) - timedelta(minutes=5)
    recent_orders = db.query(Order).filter(
        Order.phone == order_data.phone,
        Order.created_at >= five_mins_ago
    ).all()
    
    input_items = {(i.garment_type, i.quantity) for i in order_data.items}
    for recent in recent_orders:
        recent_items = {(i.garment_type, i.quantity) for i in recent.items}
        if input_items == recent_items:
            raise HTTPException(status_code=400, detail="Duplicate order detected")

    total_amount = 0.0
    
    # Calculate total and validate items
    for item in order_data.items:
        if item.garment_type not in PRICING:
            raise HTTPException(status_code=400, detail=f"Invalid garment type: {item.garment_type}")
        total_amount += PRICING[item.garment_type] * item.quantity
        
    # Create Order object
    db_order = Order(
        customer_name=order_data.customer_name,
        phone=order_data.phone,
        total_amount=total_amount
    )
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    
    # Create OrderItem entries
    for item in order_data.items:
        db_item = OrderItem(
            order_id=db_order.id,
            garment_type=item.garment_type,
            quantity=item.quantity,
            price_per_item=PRICING[item.garment_type]
        )
        db.add(db_item)
        
    db.commit()
    db.refresh(db_order)
    
    return db_order

def update_order_status(db: Session, order_id: int, new_status: str):
    if new_status not in ALLOWED_STATUSES:
        raise HTTPException(status_code=400, detail=f"Invalid status. Allowed: {ALLOWED_STATUSES}")
        
    db_order = db.query(Order).filter(Order.id == order_id).first()
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")
        
    db_order.status = new_status
    db.commit()
    db.refresh(db_order)
    return db_order

def get_orders(db: Session, status: str = None, customer_name: str = None, phone: str = None):
    query = db.query(Order)
    
    if status:
        query = query.filter(Order.status == status)
    if customer_name:
        query = query.filter(Order.customer_name.like(f"%{customer_name}%"))
    if phone:
        query = query.filter(Order.phone.like(f"%{phone}%"))
        
    return query.all()

def get_dashboard_data(db: Session):
    total_orders = db.query(func.count(Order.id)).scalar() or 0
    total_revenue = db.query(func.sum(Order.total_amount)).scalar() or 0.0
    
    status_counts = db.query(Order.status, func.count(Order.id)).group_by(Order.status).all()
    
    orders_per_status = {status: 0 for status in ALLOWED_STATUSES}
    for status, count in status_counts:
        if status in orders_per_status:
            orders_per_status[status] = count
            
    return {
        "total_orders": total_orders,
        "total_revenue": total_revenue,
        "orders_per_status": orders_per_status
    }

def delete_order(db: Session, order_id: int):
    db_order = db.query(Order).filter(Order.id == order_id).first()
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    # Optional: depending on cascade settings, you might need to delete items first. 
    # Since we didn't add cascade="all, delete" in models, we should delete items manually:
    db.query(OrderItem).filter(OrderItem.order_id == order_id).delete()
    
    db.delete(db_order)
    db.commit()
    return True
