@echo off
title Srinivasan Portfolio - Dev Server
cd /d "%~dp0"

if not exist node_modules (
  echo Installing dependencies...
  call npm.cmd install
  if errorlevel 1 (
    echo Install failed.
    pause
    exit /b 1
  )
)

echo Starting dev server on http://localhost:3000
start "" http://localhost:3000
call npm.cmd run dev

pause
