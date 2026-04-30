from fastapi import APIRouter, Body
router = APIRouter()
@router.post('/')
def classify(data: dict = Body(...)):
    return {'pii_fields': ['email', 'ssn'], 'risk_level': 'HIGH'}
