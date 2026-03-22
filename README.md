# Docker Best Practices - Choosing Base Images

Learn how the choice of base image impacts your Docker image size, security, and compatibility.

## The Problem

The provided `Dockerfile.full` uses `node:24` — a full Debian-based image with build tools, documentation, and utilities. It works, but is it the right choice for production?

## Getting Started

```bash
# Build with the full base image
docker build -f Dockerfile.full -t bp-base-images:full .

# Check the size
docker images bp-base-images:full
```

## Exercise

Write your own `Dockerfile.optimized` using a smaller base image. Target: under 250MB.

## Useful Base Images

| Base Image | Description |
|---|---|
| `node:24` | Full Debian with build tools |
| `node:24-slim` | Minimal Debian |
| `node:24-alpine` | Alpine Linux (musl libc) |
| `gcr.io/distroless/nodejs24-debian12` | No shell, no package manager |
