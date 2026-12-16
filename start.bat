@echo off
chcp 65001 >nul
title Piano Studio - Nauka gry na pianinie (Casio LK-280)
cd /d "%~dp0"

echo.
echo  =========================================================
echo    Piano Studio - Nauka gry na pianinie dla Casio LK-280
echo  =========================================================
echo.
echo  Uruchamianie serwera lokalnego (http://localhost:8765)...
echo  Podlacz Casio LK-280 kablem USB i otworz strone w Chrome lub Edge.
echo  Aby zatrzymac program, zamknij to okno lub nacisnij Ctrl+C.
echo.

start "" "http://localhost:8765"
python backend\server.py
pause
