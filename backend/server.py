from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone, date


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class OpticalShop(BaseModel):
    model_config = ConfigDict(extra="ignore")
    ShopID: int
    ShopName: str
    ContactNo: str
    Address1: str
    Address2: Optional[str] = ""
    city: str
    state: str
    email: str

class OpticalShopCreate(BaseModel):
    ShopName: str
    ContactNo: str
    Address1: str
    Address2: Optional[str] = ""
    city: str
    state: str
    email: str

class Patient(BaseModel):
    model_config = ConfigDict(extra="ignore")
    PatientID: int
    Name: str
    Age: int
    Gender: str
    ContactNo: str

class PatientCreate(BaseModel):
    Name: str
    Age: int
    Gender: str
    ContactNo: str

class Lens(BaseModel):
    model_config = ConfigDict(extra="ignore")
    lensID: int
    lenstype: str
    material: str
    colour: str
    coating: str
    otherspec: Optional[str] = ""

class LensCreate(BaseModel):
    lenstype: str
    material: str
    colour: str
    coating: str
    otherspec: Optional[str] = ""

class Prescription(BaseModel):
    model_config = ConfigDict(extra="ignore")
    PrescriptionID: int
    PatientID: int
    Spherical_Left: float
    Spherical_Right: float
    Cylindrical_Left: float
    Cylindrical_Right: float
    Addition: float
    prescriptiondate: str
    axisleft: int
    axisright: int
    othernotes: Optional[str] = ""

class PrescriptionCreate(BaseModel):
    PatientID: int
    Spherical_Left: float
    Spherical_Right: float
    Cylindrical_Left: float
    Cylindrical_Right: float
    Addition: float
    prescriptiondate: str
    axisleft: int
    axisright: int
    othernotes: Optional[str] = ""

class Order(BaseModel):
    model_config = ConfigDict(extra="ignore")
    OrderID: int
    PrescriptionID: int
    shopId: int
    lensId: int
    OrderDate: str
    DeliveryDate: str
    Status: str

class OrderCreate(BaseModel):
    PrescriptionID: int
    shopId: int
    lensId: int
    OrderDate: str
    DeliveryDate: str
    Status: str

class OrderTracking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    TrackingID: int
    OrderID: int
    UpdatedDate: str
    Status: str
    updatedby: str

class OrderTrackingCreate(BaseModel):
    OrderID: int
    UpdatedDate: str
    Status: str
    updatedby: str


# Helper function to get next ID
async def get_next_id(collection_name: str, field_name: str) -> int:
    result = await db[collection_name].find_one(sort=[(field_name, -1)])
    if result:
        return result[field_name] + 1
    return 1


# Optical Shop Routes
@api_router.post("/shops", response_model=OpticalShop)
async def create_shop(shop: OpticalShopCreate):
    shop_id = await get_next_id("optical_shops", "ShopID")
    shop_dict = shop.model_dump()
    shop_dict["ShopID"] = shop_id
    await db.optical_shops.insert_one(shop_dict)
    return OpticalShop(**shop_dict)

@api_router.get("/shops", response_model=List[OpticalShop])
async def get_shops():
    shops = await db.optical_shops.find({}, {"_id": 0}).to_list(1000)
    return shops

@api_router.get("/shops/{shop_id}", response_model=OpticalShop)
async def get_shop(shop_id: int):
    shop = await db.optical_shops.find_one({"ShopID": shop_id}, {"_id": 0})
    if not shop:
        raise HTTPException(status_code=404, detail="Shop not found")
    return shop

@api_router.put("/shops/{shop_id}", response_model=OpticalShop)
async def update_shop(shop_id: int, shop: OpticalShopCreate):
    shop_dict = shop.model_dump()
    shop_dict["ShopID"] = shop_id
    result = await db.optical_shops.update_one(
        {"ShopID": shop_id},
        {"$set": shop_dict}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Shop not found")
    return OpticalShop(**shop_dict)

@api_router.delete("/shops/{shop_id}")
async def delete_shop(shop_id: int):
    result = await db.optical_shops.delete_one({"ShopID": shop_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Shop not found")
    return {"message": "Shop deleted successfully"}


# Patient Routes
@api_router.post("/patients", response_model=Patient)
async def create_patient(patient: PatientCreate):
    patient_id = await get_next_id("patients", "PatientID")
    patient_dict = patient.model_dump()
    patient_dict["PatientID"] = patient_id
    await db.patients.insert_one(patient_dict)
    return Patient(**patient_dict)

@api_router.get("/patients", response_model=List[Patient])
async def get_patients():
    patients = await db.patients.find({}, {"_id": 0}).to_list(1000)
    return patients

@api_router.get("/patients/{patient_id}", response_model=Patient)
async def get_patient(patient_id: int):
    patient = await db.patients.find_one({"PatientID": patient_id}, {"_id": 0})
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return patient

@api_router.put("/patients/{patient_id}", response_model=Patient)
async def update_patient(patient_id: int, patient: PatientCreate):
    patient_dict = patient.model_dump()
    patient_dict["PatientID"] = patient_id
    result = await db.patients.update_one(
        {"PatientID": patient_id},
        {"$set": patient_dict}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Patient not found")
    return Patient(**patient_dict)

@api_router.delete("/patients/{patient_id}")
async def delete_patient(patient_id: int):
    result = await db.patients.delete_one({"PatientID": patient_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Patient not found")
    return {"message": "Patient deleted successfully"}


# Lens Routes
@api_router.post("/lenses", response_model=Lens)
async def create_lens(lens: LensCreate):
    lens_id = await get_next_id("lenses", "lensID")
    lens_dict = lens.model_dump()
    lens_dict["lensID"] = lens_id
    await db.lenses.insert_one(lens_dict)
    return Lens(**lens_dict)

@api_router.get("/lenses", response_model=List[Lens])
async def get_lenses():
    lenses = await db.lenses.find({}, {"_id": 0}).to_list(1000)
    return lenses

@api_router.get("/lenses/{lens_id}", response_model=Lens)
async def get_lens(lens_id: int):
    lens = await db.lenses.find_one({"lensID": lens_id}, {"_id": 0})
    if not lens:
        raise HTTPException(status_code=404, detail="Lens not found")
    return lens

@api_router.put("/lenses/{lens_id}", response_model=Lens)
async def update_lens(lens_id: int, lens: LensCreate):
    lens_dict = lens.model_dump()
    lens_dict["lensID"] = lens_id
    result = await db.lenses.update_one(
        {"lensID": lens_id},
        {"$set": lens_dict}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Lens not found")
    return Lens(**lens_dict)

@api_router.delete("/lenses/{lens_id}")
async def delete_lens(lens_id: int):
    result = await db.lenses.delete_one({"lensID": lens_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lens not found")
    return {"message": "Lens deleted successfully"}


# Prescription Routes
@api_router.post("/prescriptions", response_model=Prescription)
async def create_prescription(prescription: PrescriptionCreate):
    # Verify patient exists
    patient = await db.patients.find_one({"PatientID": prescription.PatientID})
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    
    prescription_id = await get_next_id("prescriptions", "PrescriptionID")
    prescription_dict = prescription.model_dump()
    prescription_dict["PrescriptionID"] = prescription_id
    await db.prescriptions.insert_one(prescription_dict)
    return Prescription(**prescription_dict)

@api_router.get("/prescriptions", response_model=List[Prescription])
async def get_prescriptions():
    prescriptions = await db.prescriptions.find({}, {"_id": 0}).to_list(1000)
    return prescriptions

@api_router.get("/prescriptions/{prescription_id}", response_model=Prescription)
async def get_prescription(prescription_id: int):
    prescription = await db.prescriptions.find_one({"PrescriptionID": prescription_id}, {"_id": 0})
    if not prescription:
        raise HTTPException(status_code=404, detail="Prescription not found")
    return prescription

@api_router.put("/prescriptions/{prescription_id}", response_model=Prescription)
async def update_prescription(prescription_id: int, prescription: PrescriptionCreate):
    # Verify patient exists
    patient = await db.patients.find_one({"PatientID": prescription.PatientID})
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    
    prescription_dict = prescription.model_dump()
    prescription_dict["PrescriptionID"] = prescription_id
    result = await db.prescriptions.update_one(
        {"PrescriptionID": prescription_id},
        {"$set": prescription_dict}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Prescription not found")
    return Prescription(**prescription_dict)

@api_router.delete("/prescriptions/{prescription_id}")
async def delete_prescription(prescription_id: int):
    result = await db.prescriptions.delete_one({"PrescriptionID": prescription_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Prescription not found")
    return {"message": "Prescription deleted successfully"}


# Order Routes
@api_router.post("/orders", response_model=Order)
async def create_order(order: OrderCreate):
    # Verify prescription, shop, and lens exist
    prescription = await db.prescriptions.find_one({"PrescriptionID": order.PrescriptionID})
    if not prescription:
        raise HTTPException(status_code=404, detail="Prescription not found")
    
    shop = await db.optical_shops.find_one({"ShopID": order.shopId})
    if not shop:
        raise HTTPException(status_code=404, detail="Shop not found")
    
    lens = await db.lenses.find_one({"lensID": order.lensId})
    if not lens:
        raise HTTPException(status_code=404, detail="Lens not found")
    
    order_id = await get_next_id("orders", "OrderID")
    order_dict = order.model_dump()
    order_dict["OrderID"] = order_id
    await db.orders.insert_one(order_dict)
    return Order(**order_dict)

@api_router.get("/orders", response_model=List[Order])
async def get_orders():
    orders = await db.orders.find({}, {"_id": 0}).to_list(1000)
    return orders

@api_router.get("/orders/{order_id}", response_model=Order)
async def get_order(order_id: int):
    order = await db.orders.find_one({"OrderID": order_id}, {"_id": 0})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order

@api_router.put("/orders/{order_id}", response_model=Order)
async def update_order(order_id: int, order: OrderCreate):
    # Verify prescription, shop, and lens exist
    prescription = await db.prescriptions.find_one({"PrescriptionID": order.PrescriptionID})
    if not prescription:
        raise HTTPException(status_code=404, detail="Prescription not found")
    
    shop = await db.optical_shops.find_one({"ShopID": order.shopId})
    if not shop:
        raise HTTPException(status_code=404, detail="Shop not found")
    
    lens = await db.lenses.find_one({"lensID": order.lensId})
    if not lens:
        raise HTTPException(status_code=404, detail="Lens not found")
    
    order_dict = order.model_dump()
    order_dict["OrderID"] = order_id
    result = await db.orders.update_one(
        {"OrderID": order_id},
        {"$set": order_dict}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Order not found")
    return Order(**order_dict)

@api_router.delete("/orders/{order_id}")
async def delete_order(order_id: int):
    result = await db.orders.delete_one({"OrderID": order_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Order not found")
    return {"message": "Order deleted successfully"}


# Order Tracking Routes
@api_router.post("/order-tracking", response_model=OrderTracking)
async def create_tracking(tracking: OrderTrackingCreate):
    # Verify order exists
    order = await db.orders.find_one({"OrderID": tracking.OrderID})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    tracking_id = await get_next_id("order_tracking", "TrackingID")
    tracking_dict = tracking.model_dump()
    tracking_dict["TrackingID"] = tracking_id
    await db.order_tracking.insert_one(tracking_dict)
    return OrderTracking(**tracking_dict)

@api_router.get("/order-tracking", response_model=List[OrderTracking])
async def get_all_tracking():
    tracking = await db.order_tracking.find({}, {"_id": 0}).to_list(1000)
    return tracking

@api_router.get("/order-tracking/order/{order_id}", response_model=List[OrderTracking])
async def get_tracking_by_order(order_id: int):
    tracking = await db.order_tracking.find({"OrderID": order_id}, {"_id": 0}).to_list(1000)
    return tracking


# Root route
@api_router.get("/")
async def root():
    return {"message": "Optical Shop Management System API"}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()