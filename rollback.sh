#!/bin/bash

set -euo pipefail

# Move to script directory
cd "$(dirname "$0")"

# Load environment variables from .env (if exists)
if [[ -f .credenv ]]; then
  echo "📦 Loading environment variables from .credenv..."
  export $(grep -v '^#' .credenv | xargs)
fi

# Configurations
aws_account_id=410477564402
region=ap-south-1
repo_name=nest-sample-app
deployment_name=nest-sample-app
container_name=nest-sample-app

# Prompt for image tag
echo "📦 Available tags in ECR:"
aws ecr list-images \
  --repository-name $repo_name \
  --region $region \
  --query 'imageIds[*].imageTag' \
  --output text | tr '\t' '\n' | sort -r

echo ""
read -p "📝 Enter image tag to rollback to (e.g., 20250804120000): " image_tag

# Full image URI
image_uri="$aws_account_id.dkr.ecr.$region.amazonaws.com/$repo_name:$image_tag"

# Rollback
echo "🔁 Rolling back deployment '$deployment_name' to image: $image_uri ..."
kubectl set image deployment/$deployment_name $container_name=$image_uri

# Optional: force restart to re-pull image
echo "♻️ Restarting deployment..."
kubectl rollout restart deployment $deployment_name

# Show status
echo "📡 Monitoring rollout..."
kubectl rollout status deployment/$deployment_name

echo "✅ Rollback Complete to: $image_uri"
