@echo off
cd /d "%~dp0app\src\main\assets"
python -m http.server 8080
