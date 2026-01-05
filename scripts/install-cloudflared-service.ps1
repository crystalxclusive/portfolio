<#
PowerShell helper to install cloudflared as a Windows service.

Run this script from an elevated (Administrator) PowerShell prompt.
It will:
- verify cloudflared is on PATH
- list existing tunnels and optionally create one
- optionally route a hostname to the tunnel
- attempt `cloudflared service install <tunnel>` and start the service

This script is interactive and safe to inspect before running.
#>

function Ensure-Admin {
    $isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
    if (-not $isAdmin) {
        Write-Error "This script must be run in an elevated PowerShell (Run as Administrator)."
        exit 1
    }
}

function Ensure-Cloudflared {
    $cf = Get-Command cloudflared -ErrorAction SilentlyContinue
    if (-not $cf) {
        Write-Error "cloudflared not found. Install it first (see docs)."
        Write-Output "Install via Chocolatey: choco install cloudflared"
        exit 1
    }
}

function List-Tunnels {
    Write-Output "Existing tunnels (if any):"
    & cloudflared tunnel list 2>&1
}

function Create-Tunnel([string]$name) {
    Write-Output "Creating tunnel: $name"
    $out = & cloudflared tunnel create $name 2>&1
    Write-Output $out
    # user can inspect output for created ID/credentials file
}

function Route-Dns([string]$tunnelName, [string]$hostname) {
    Write-Output "Routing DNS: $hostname -> tunnel $tunnelName"
    & cloudflared tunnel route dns $tunnelName $hostname 2>&1 | Write-Output
}

function Install-Service([string]$tunnelName) {
    Write-Output "Installing cloudflared service for tunnel: $tunnelName"
    try {
        & cloudflared service install $tunnelName 2>&1 | Write-Output
    } catch {
        Write-Error "Service install failed: $_"
    }
}

function Start-ServiceIfExists {
    $svc = Get-Service -Name cloudflared -ErrorAction SilentlyContinue
    if ($svc) {
        if ($svc.Status -ne 'Running') {
            Start-Service cloudflared
        }
        Get-Service cloudflared | Format-Table -AutoSize
    } else {
        Write-Output "cloudflared service not found after install. Check logs or run 'cloudflared service install <tunnel>' manually."
    }
}

## --- main ---
Ensure-Admin
Ensure-Cloudflared
List-Tunnels

$tunnel = Read-Host "Enter the tunnel name to use (existing or new name)"
if (-not $tunnel) { Write-Error "Tunnel name is required"; exit 1 }

$create = Read-Host "Create tunnel if it does not exist? (y/N)"
if ($create -match '^[Yy]') { Create-Tunnel -name $tunnel }

$route = Read-Host "Route a hostname to this tunnel (e.g. dev.example.com)? Leave empty to skip"
if ($route) { Route-Dns -tunnelName $tunnel -hostname $route }

Install-Service -tunnelName $tunnel
Start-ServiceIfExists

Write-Output "Done. If the service reports errors, check Event Viewer (Windows Logs → System/Application) and the cloudflared logs."
