import re
from typing import Dict, List

class ClassificationEngine:
    """Engine to detect and tag PII fields within data structures."""
    
    PII_PATTERNS = {
        "EMAIL": r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+",
        "PHONE": r"(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}",
        "SSN": r"\d{3}-\d{2}-\d{4}",
        "CREDIT_CARD": r"\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}",
        "IP_ADDRESS": r"\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}"
    }

    def classify_text(self, text: str) -> List[str]:
        tags = []
        for pii_type, pattern in self.PII_PATTERNS.items():
            if re.search(pattern, text):
                tags.append(pii_type)
        return tags

    def classify_dict(self, data: Dict) -> Dict[str, List[str]]:
        results = {}
        for key, value in data.items():
            if isinstance(value, str):
                results[key] = self.classify_text(value)
            elif isinstance(value, dict):
                results[key] = ["OBJECT"] # Recursion could be added
        return results

if __name__ == "__main__":
    engine = ClassificationEngine()
    sample = {"email": "user@example.com", "phone": "555-010-9999", "message": "My SSN is 123-45-6789"}
    print(engine.classify_dict(sample))
