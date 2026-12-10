# Terraform — personal-site

Infraestructura del sitio en AWS: **S3 privado + CloudFront (OAC) + ACM + Route53**.

## Requisitos

- Terraform >= 1.6
- AWS CLI v2 con credenciales de un usuario con permisos (S3, CloudFront, ACM, Route53).
- El dominio registrado en Route53 (la hosted zone debe existir).

## Uso

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars
terraform init
terraform plan
terraform apply
```

Al terminar, Terraform devuelve:

- `bucket_name`
- `cloudfront_distribution_id`
- `site_url` (`https://juancarrizo.dev`)

## Deploy del sitio

```bash
aws s3 sync ../dist/ s3://<bucket_name>/ --delete
aws cloudfront create-invalidation --distribution-id <id> --paths "/*"
```

(o usar el workflow de GitHub Actions).

## Notas

- El bucket es **privado**; CloudFront accede con **OAC**.
- El certificado ACM debe estar en **us-east-1** (CloudFront).
- `terraform.tfstate` y `terraform.tfvars` están en `.gitignore`.
