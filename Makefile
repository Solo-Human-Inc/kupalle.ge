# Build & push to AWS ECR.
# Usage: make push AWS_ACCOUNT_ID=123456789012 AWS_REGION=eu-central-1 TAG=v1
AWS_REGION     ?= eu-central-1
AWS_ACCOUNT_ID ?= $(shell aws sts get-caller-identity --query Account --output text)
REPO           ?= kupalle
TAG            ?= $(shell git rev-parse --short HEAD 2>/dev/null || echo latest)
PLATFORMS      ?= linux/amd64,linux/arm64
REGISTRY        = $(AWS_ACCOUNT_ID).dkr.ecr.$(AWS_REGION).amazonaws.com
IMAGE           = $(REGISTRY)/$(REPO)

.PHONY: build run login repo push

build:            ## local image for your machine
	docker build -t $(REPO):local .

run: build        ## http://localhost:8080
	docker run --rm -p 8080:8080 $(REPO):local

login:
	aws ecr get-login-password --region $(AWS_REGION) | docker login --username AWS --password-stdin $(REGISTRY)

repo:             ## create the ECR repository (once)
	aws ecr describe-repositories --region $(AWS_REGION) --repository-names $(REPO) >/dev/null 2>&1 || \
	aws ecr create-repository --region $(AWS_REGION) --repository-name $(REPO) --image-scanning-configuration scanOnPush=true

push: login repo  ## multi-arch build (amd64 + arm64/Graviton) and push
	docker buildx build --platform $(PLATFORMS) -t $(IMAGE):$(TAG) -t $(IMAGE):latest --push .
	@echo "pushed $(IMAGE):$(TAG)"
