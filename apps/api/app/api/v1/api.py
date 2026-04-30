from fastapi import APIRouter
from app.api.v1.endpoints import (
    auth, classify, anonymize, consent, dsar, policy, risk, audit, dashboard
)

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(classify.router, prefix="/classify", tags=["classify"])
api_router.include_router(anonymize.router, prefix="/anonymize", tags=["anonymize"])
api_router.include_router(consent.router, prefix="/consent", tags=["consent"])
api_router.include_router(dsar.router, prefix="/dsar", tags=["dsar"])
api_router.include_router(policy.router, prefix="/policy", tags=["policy"])
api_router.include_router(risk.router, prefix="/risk", tags=["risk"])
api_router.include_router(audit.router, prefix="/audit", tags=["audit"])
api_router.include_router(dashboard.router, prefix="/dashboard", tags=["dashboard"])
