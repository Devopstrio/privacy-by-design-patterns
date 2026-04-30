from fastapi import APIRouter
router = APIRouter()
@router.get('/')
def get_dsar():
    return {'status': 'ok', 'component': 'dsar'}
