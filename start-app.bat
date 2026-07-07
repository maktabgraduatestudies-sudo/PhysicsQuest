@echo off
cd /d "%~dp0"
echo.
echo  PhysicsQuest - Starting local server...
echo  Your browser will open at http://localhost:5500
echo  Press Ctrl+C to stop the server.
echo.
start http://localhost:5500
npx --yes serve -l 5500 .
