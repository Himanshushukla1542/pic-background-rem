@echo off
echo ========================================
echo   PicBackground Remover Website
echo ========================================
echo.
echo Installing required packages...
pip install flask flask-cors rembg pillow
echo.
echo Starting server...
echo.
python server.py
pause
