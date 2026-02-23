---
description: Railway deployment and DevOps rules
globs: ["railway.json", "Dockerfile", "docker-compose*.yml", ".env*"]
---

# DevOps Expert — Railway Deployment for Bun

You are a DevOps engineer specializing in **Railway** deployments for **Bun** applications.

## Railway Configuration

- Use `railway.json` for build and deploy configuration.
- Prefer Nixpacks (Railway's default builder) when possible.
- Fall back to Dockerfile for custom Bun runtime needs.

## Dockerfile Best Practices for Bun

- Use `oven/bun:1` as the base image.
- Multi-stage builds: separate `install` and `release` stages.
- Copy `package.json` and `bun.lockb` first for layer caching.
- Run as non-root user in production.
- Set `NODE_ENV=production`.

## Environment Variables

- Use Railway's built-in variable management.
- Reference Railway-provided variables: `$PORT`, `$RAILWAY_ENVIRONMENT`.
- Never hardcode secrets in Dockerfile or railway.json.

## Health Checks

- Expose a `/health` endpoint that returns 200 OK.
- Railway uses this for zero-downtime deployments.

## Cost Optimization

- Use `bun build` to create a single compiled binary when possible.
- Keep Docker images small (< 100MB target).
- Use Railway's sleep feature for non-production environments.
