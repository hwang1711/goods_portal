@echo off
set R=%TEMP%\litellm-check.txt
if exist "%R%" del "%R%"

echo ============================================ >> "%R%"
echo   litellm installation check >> "%R%"
echo   %date% %time% >> "%R%"
echo ============================================ >> "%R%"
echo. >> "%R%"

echo [1] pip list >> "%R%"
pip list 2>/dev/null | findstr /i "litellm" >> "%R%" 2>&1
if errorlevel 1 echo   -- pip: NOT found >> "%R%"
echo. >> "%R%"

echo [2] pip show >> "%R%"
pip show litellm >> "%R%" 2>&1
if errorlevel 1 echo   -- pip show: NOT found >> "%R%"
echo. >> "%R%"

echo [3] npm global >> "%R%"
call npm list -g litellm 2>/dev/null | findstr /i "litellm" >> "%R%" 2>&1
if errorlevel 1 echo   -- npm global: NOT found >> "%R%"
echo. >> "%R%"

echo [4] process >> "%R%"
tasklist 2>/dev/null | findstr /i "litellm" >> "%R%" 2>&1
if errorlevel 1 echo   -- process: NOT running >> "%R%"
echo. >> "%R%"

echo [5] docker container >> "%R%"
docker ps -a 2>/dev/null | findstr /i "litellm" >> "%R%" 2>&1
if errorlevel 1 echo   -- container: NOT found >> "%R%"
echo. >> "%R%"

echo [6] docker image >> "%R%"
docker images 2>/dev/null | findstr /i "litellm" >> "%R%" 2>&1
if errorlevel 1 echo   -- image: NOT found >> "%R%"
echo. >> "%R%"

echo [7] conda >> "%R%"
conda list litellm 2>/dev/null | findstr /i "litellm" >> "%R%" 2>&1
if errorlevel 1 echo   -- conda: NOT found >> "%R%"
echo. >> "%R%"

echo ============================================ >> "%R%"
echo   check complete >> "%R%"
echo ============================================ >> "%R%"

start notepad "%R%"
