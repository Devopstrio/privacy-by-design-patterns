from fastapi import APIRouter
router = APIRouter()
@router.get('/')
def get_consent():
    return {'status': 'ok', 'component': 'consent'}
