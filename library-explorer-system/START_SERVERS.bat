@echo off
REM Start Backend Server
cd /d "d:\no sql\library-explorer-system\backend"
echo Starting Backend Server on http://localhost:4000
start "Backend Server" node server.js

REM Wait 3 seconds
timeout /t 3 /nobreak

REM Start Frontend Server
cd /d "d:\no sql\library-explorer-system\frontend"
echo Starting Frontend Server on http://localhost:3000
start "Frontend Server" npm run dev

REM Keep terminal open
pause
