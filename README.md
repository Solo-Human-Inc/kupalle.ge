# KUPALLE

Countdown landing page (React + Vite), served by non-root nginx on port 8080.

## Local dev
    npm install && npm run dev

## Docker
    make run                     # build + run on http://localhost:8080

## Push to AWS ECR (multi-arch amd64/arm64)
    make push AWS_REGION=eu-central-1 TAG=v1

## Deploy to EKS
Edit the image in `k8s/deployment.yaml`, then `kubectl apply -f k8s/`.

## Runtime config (env vars, no rebuild needed)
| Var | Default |
|---|---|
| `TARGET_DATE` | `2027-06-23T00:00:00+04:00` |
| `INSTAGRAM_URL` | `https://instagram.com/kupalle.ge/` |
| `TELEGRAM_URL` | `https://t.me/kupalle_fest` |

Health check: `GET /healthz`.
