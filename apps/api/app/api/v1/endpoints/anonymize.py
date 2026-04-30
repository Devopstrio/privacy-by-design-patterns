from fastapi import APIRouter
router = APIRouter()
@router.get('/')
def get_anonymize():
    return {'status': 'ok', 'component': 'anonymize'}
