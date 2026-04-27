from pydantic import BaseModel
from typing import List

class OrderItemCreate(BaseModel):
    garment_type: str
    quantity: int

class OrderCreate(BaseModel):
    customer_name: str
    phone: str
    items: List[OrderItemCreate]

class StatusUpdate(BaseModel):
    status: str
