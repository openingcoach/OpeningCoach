@echo off
REM Starts Opening Coach on http://localhost:8765 and opens it in your browser.
cd /d "%~dp0"
where py >nul 2>nul && (py server.py & goto :eof)
where python >nul 2>nul && (python server.py & goto :eof)
echo Python is required to run Opening Coach. Install it from https://www.python.org/
pause
