#!/usr/bin/env bash
set -euo pipefail

echo "Applying production database migrations..."
npx prisma migrate deploy

echo "Building CreatorHub for production..."
npm run build
