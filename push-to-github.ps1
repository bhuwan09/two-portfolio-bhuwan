# Push dual-identity-portfolio to GitHub
# Run in PowerShell: .\push-to-github.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$remote = "https://github.com/bhuwan09/two-portfolio-bhuwan.git"

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Host "Git is not installed. Install from https://git-scm.com/download/win" -ForegroundColor Red
  exit 1
}

if (-not (Test-Path .git)) {
  git init
  Write-Host "Initialized git repository."
}

git add .
git status

$pending = git status --porcelain
if ($pending) {
  git commit -m "Initial portfolio: dual identity site"
  Write-Host "Created commit."
} else {
  Write-Host "Nothing new to commit."
}

git branch -M main

$existing = git remote get-url origin 2>$null
if ($LASTEXITCODE -eq 0) {
  git remote set-url origin $remote
} else {
  git remote add origin $remote
}

Write-Host "Pushing to $remote ..."
git push -u origin main

if ($LASTEXITCODE -ne 0) {
  Write-Host ""
  Write-Host "Push failed. If the remote has existing commits, try:" -ForegroundColor Yellow
  Write-Host "  git pull --rebase origin main" -ForegroundColor Yellow
  Write-Host "  git push -u origin main" -ForegroundColor Yellow
  Write-Host ""
  Write-Host "If auth failed, sign in with GitHub CLI (gh auth login) or use a Personal Access Token." -ForegroundColor Yellow
  exit 1
}

Write-Host ""
Write-Host "Success! Repository:" -ForegroundColor Green
Write-Host "  https://github.com/bhuwan09/two-portfolio-bhuwan" -ForegroundColor Green
Write-Host ""
Write-Host "Enable GitHub Pages:" -ForegroundColor Cyan
Write-Host "  Settings -> Pages -> Source: GitHub Actions" -ForegroundColor Cyan
Write-Host "Live site (after Actions runs):" -ForegroundColor Cyan
Write-Host "  https://bhuwan09.github.io/two-portfolio-bhuwan/" -ForegroundColor Cyan
