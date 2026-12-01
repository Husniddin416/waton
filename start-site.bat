@echo off
title InfoLogik React Server
echo ========================================================
echo   InfoLogik React platformasi ishga tushirilmoqda...
echo ========================================================
echo.
timeout /t 2 >nul
start http://localhost:3000
npm run dev
pause
