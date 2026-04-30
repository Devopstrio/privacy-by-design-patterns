import hashlib
import hmac
from typing import Any

class AnonymizationEngine:
    """Engine for hashing, tokenization, and masking of PII."""
    
    def __init__(self, salt: str = "default_salt"):
        self.salt = salt.encode()

    def hash_pii(self, value: str) -> str:
        """SHA-256 Hashing with HMAC."""
        return hmac.new(self.salt, value.encode(), hashlib.sha256).hexdigest()

    def mask_email(self, email: str) -> str:
        """Mask email address (e.g., u***r@example.com)."""
        try:
            name, domain = email.split('@')
            return f"{name[0]}***{name[-1]}@{domain}"
        except:
            return "****@****.***"

    def tokenize(self, value: str) -> str:
        """Simulation of tokenization (reversible pseudonymization)."""
        # In production, this would map to a secure vault
        return f"TOKEN_{self.hash_pii(value)[:12]}"

if __name__ == "__main__":
    engine = AnonymizationEngine()
    print(f"Hashed Email: {engine.hash_pii('user@example.com')}")
    print(f"Masked Email: {engine.mask_email('user@example.com')}")
    print(f"Token: {engine.tokenize('user@example.com')}")
