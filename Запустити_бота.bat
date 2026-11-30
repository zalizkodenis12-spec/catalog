@echo off
chcp 65001 >nul
cd /d "%~dp0"
:loop
node bot-runner.js
timeout /t 5 /nobreak >nul
goto loop
