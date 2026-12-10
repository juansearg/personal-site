variable "domain" {
  description = "Dominio principal (apex), sin www."
  type        = string
  default     = "juancarrizo.dev"
}

variable "aws_region" {
  description = "Región de S3. ACM y CloudFront se crean igual en us-east-1."
  type        = string
  default     = "us-east-1"
}

variable "bucket_name" {
  description = "Nombre del bucket S3 (globalmente único)."
  type        = string
  default     = "juancarrizo-dev-site"
}

variable "create_www" {
  description = "Crear también el registro www (redirige al apex vía CloudFront)."
  type        = bool
  default     = true
}
