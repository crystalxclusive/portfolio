# Build and serve the static _site folder on http://localhost:8080
# Usage: Run this in PowerShell from the repo root.

Write-Output "Installing dependencies (if missing)..."
npm install

Write-Output "Building the site with Eleventy..."
npm run build

Write-Output "Starting static server at http://localhost:8080 (press Ctrl+C to stop)..."
# Use npx so http-server is invoked without global install
npx http-server ./_site -p 8080
