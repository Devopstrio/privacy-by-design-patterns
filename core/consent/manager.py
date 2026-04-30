import datetime
from typing import Dict, List, Optional

class ConsentManager:
    """Manages user consent records and purpose-based access control."""
    
    def __init__(self):
        self.consent_ledger = {} # user_id -> {purpose -> {status, timestamp, ttl}}

    def record_consent(self, user_id: str, purpose: str, status: bool, ttl_days: int = 365):
        if user_id not in self.consent_ledger:
            self.consent_ledger[user_id] = {}
        
        self.consent_ledger[user_id][purpose] = {
            "status": status,
            "timestamp": datetime.datetime.now().isoformat(),
            "expires_at": (datetime.datetime.now() + datetime.timedelta(days=ttl_days)).isoformat()
        }

    def validate_access(self, user_id: str, purpose: str) -> bool:
        user_consent = self.consent_ledger.get(user_id, {})
        purpose_consent = user_consent.get(purpose)
        
        if not purpose_consent:
            return False
            
        if not purpose_consent["status"]:
            return False
            
        expires_at = datetime.datetime.fromisoformat(purpose_consent["expires_at"])
        if datetime.datetime.now() > expires_at:
            return False
            
        return True

class DSARManager:
    """Handles Data Subject Access Requests (DSAR)."""
    
    def __init__(self):
        self.requests = {} # request_id -> {user_id, type, status, created_at}

    def create_request(self, user_id: str, request_type: str) -> str:
        request_id = f"DSAR-{len(self.requests) + 1001}"
        self.requests[request_id] = {
            "user_id": user_id,
            "type": request_type,
            "status": "IN_PROGRESS",
            "created_at": datetime.datetime.now().isoformat()
        }
        return request_id

    def export_data(self, user_id: str, data_store: Dict) -> Dict:
        """Simulates data portability (Right to Access)."""
        # In production, this would crawl multiple databases
        return {k: v for k, v in data_store.items() if v.get("user_id") == user_id}

if __name__ == "__main__":
    cm = ConsentManager()
    cm.record_consent("user_123", "MARKETING", True)
    print(f"Marketing Access: {cm.validate_access('user_123', 'MARKETING')}")
    print(f"Analytics Access: {cm.validate_access('user_123', 'ANALYTICS')}")
