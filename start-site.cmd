@echo off
title Digimark Technologies - local site
cd /d "%~dp0"

if not exist node_modules (
  echo Installing dependencies...
  call npm install
)

echo Starting the site at http://localhost:3000
echo Keep this window open. Press Ctrl+C to stop.
start "" http://localhost:3000
call npm run dev
pause
