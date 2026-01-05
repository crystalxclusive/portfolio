Cloudflare Tunnel (cloudflared) setup

This doc provides step-by-step instructions and a helper script to create and run a Cloudflare Tunnel on Windows and install it as a service.

Prerequisites
- A Cloudflare account and a zone for the hostname you want to use (e.g., dev.crystalxclusive.com). Add the domain to Cloudflare DNS first.
- Install `cloudflared` and ensure it's on your PATH. On Windows you can use Chocolatey:
  - choco install cloudflared

Quick steps
1. Authenticate cloudflared with Cloudflare:
   - Run `cloudflared tunnel login` and follow the browser flow to allow cloudflared access to your Cloudflare account and zone.
2. Create or choose a tunnel name (example: `retry-dev`):
   - `cloudflared tunnel create retry-dev`
   - Note the tunnel ID and where the credentials file is saved (e.g., `%USERPROFILE%\.cloudflared\<TUNNEL-ID>.json`).
3. Add a DNS route (example):
   - `cloudflared tunnel route dns retry-dev dev.crystalxclusive.com`
4. Put a config file in `.cloudflared/config.yml` (see `.cloudflared/config.example.yml` in the repo) and replace placeholders for the tunnel ID and credentials-file path.
5. Install the service (run PowerShell as Administrator):
   - `cloudflared service install retry-dev`
   - Start the service: `Start-Service cloudflared`

Automated helper
- There's an interactive helper script at `scripts/install-cloudflared-service.ps1` that:
  - Verifies you are running as administrator
  - Checks `cloudflared` is installed
  - Lists tunnels and can create a new one
  - Optionally routes a hostname
  - Calls `cloudflared service install <tunnel>` and starts the service

Troubleshooting
- "Access denied" or permission errors: ensure PowerShell is Run as Administrator.
- "tunnel not found" during service install: confirm the tunnel exists via `cloudflared tunnel list` and the credentials file is present in `%USERPROFILE%\.cloudflared`.
- Service fails to start: check Event Viewer → Windows Logs → System/Application, or run `sc query cloudflared` and inspect the cloudflared logs (the service runs under LocalSystem by default).

Protecting access with Cloudflare Access
- After your tunnel is up, secure it by creating a Cloudflare Access application and policy for `https://dev.crystalxclusive.com` or for `https://dev.crystalxclusive.com/admin/*`:
  - In the Cloudflare dashboard → Zero Trust → Access → Applications, add a new Self-hosted application.
  - Set Include rules to allow only your email (and moderators' emails) — this enforces login before reaching your local server.
