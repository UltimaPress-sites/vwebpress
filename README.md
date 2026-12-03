# VWebPress

VWebPress is a self-hosted website builder built on Payload CMS and Next.js. This repository owns the application source and publishes the image `ghcr.io/ultimapress-sites/vwebpress` for deployment with [vwebpress-compose](https://github.com/UltimaPress-sites/vwebpress-compose) on Coolify.

## Release process

1. Make changes and run `pnpm install --frozen-lockfile`, `pnpm exec tsc --noEmit`, and `node docker/security-check.mjs`.
2. Set `package.json` to the intended VWebPress version. Create and push a matching tag such as `v0.1.0`.
3. GitHub Actions builds `linux/amd64`, publishes `ghcr.io/ultimapress-sites/vwebpress:0.1.0`, and creates the GitHub release. Update `VWEBPRESS_TAG` for each client in Coolify after backups and review.

Site data lives in PostgreSQL and the `/app/media` and `/app/data` volumes. Use the Compose repository for production deployment. Keep a database dump and both volumes in off-server backups.

## Origin and licence

VWebPress is based on [UltimaPress by Mr Web](https://github.com/mrwebtv/ultimapress). The upstream licence and copyright notice are preserved in [LICENSE](LICENSE); third-party notices are in [NOTICES.md](NOTICES.md). Sites built for clients do not need to show upstream credit to visitors. Publication or promotion of this derived product must follow section 2 of the upstream licence.

VWebPress is an independent derivative. It is not made, approved, or supported by Mr Web.
