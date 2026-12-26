@echo off
cd /d "%~dp0"
if not exist "node_modules\.bin\vite.cmd" (
  call npx --yes pnpm@10.28.2 install --frozen-lockfile
  if errorlevel 1 exit /b 1
)
call node_modules\.bin\vite.cmd --host 127.0.0.1 --open
