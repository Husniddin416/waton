@echo off
title InfoLogik React + Telegram Bot Server
echo ========================================================
echo   InfoLogik platformasi va Telegram bot ishga tushmoqda...
echo ========================================================
echo.
start /b node server.mjs
timeout /t 2 >nul
start http://localhost:3000
npm run dev
pause
