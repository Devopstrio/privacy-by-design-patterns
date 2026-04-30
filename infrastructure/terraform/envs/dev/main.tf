module "privacy_db" {
  source = "./modules/database"

  db_name = "privacy_ledger"
}

module "consent_cache" {
  source = "./modules/redis"

  cluster_mode = false
}

module "privacy_monitoring" {
  source = "./modules/monitoring"

  retention_days = 90
}

resource "kubernetes_namespace" "privacy" {
  metadata {
    name = "enterprise-privacy"
    labels = {
      "security.privacy/enforced" = "true"
    }
  }
}

resource "kubernetes_config_map" "privacy_policies" {
  metadata {
    name      = "global-privacy-policies"
    namespace = kubernetes_namespace.privacy.metadata[0].name
  }

  data = {
    "gdpr-baseline.json" = jsonencode({
      version = "1.0.0"
      rules   = ["consent-required", "anonymization-default", "retention-365"]
    })
  }
}
