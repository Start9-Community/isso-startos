# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Never let the CORS allowlist go empty** — Isso refuses to start without one, so keep the placeholder origin the Websites action re-appends.
- **A key added to an `isso.cfg` section's shape must also be written by `serialize`** in `startos/fileModels/issoCfg.ts`. Modeled keys are excluded from the verbatim extras, so one the serializer omits is dropped on the next write.
- **Never write a resolved SMTP password into `isso.cfg`; keep `[smtp] password` the `smtpPasswordRef` reference** — `main` passes the password in the daemon's env so the server's SMTP password stays off the backed-up volume, and must always set that variable, since Isso sends an unset reference as literal text.
- **The one `main` volume is mounted twice by subpath** (`/db`, `/config`) — keep the subpaths and mountpoints in step with `utils.ts`.
