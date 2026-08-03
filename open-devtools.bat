@echo off
chcp 65001 >nul
set PROJECT=D:\wApp\cat-translator
set DEVTOOLS=
for /d %%D in ("C:\Program Files (x86)\Tencent\*") do (
  if exist "%%D\wechatdevtools.exe" set DEVTOOLS=%%D\wechatdevtools.exe
)
if defined DEVTOOLS (
  start "" "%DEVTOOLS%"
  echo Opened WeChat DevTools.
  echo Import this folder: %PROJECT%
  echo Use test/tourist AppID if prompted.
  explorer "%PROJECT%"
  exit /b 0
)
echo DevTools not found. Opening browser preview...
start "" cmd /c "cd /d %PROJECT%\preview && python -m http.server 8787"
timeout /t 1 >nul
start http://127.0.0.1:8787/
explorer "%PROJECT%"
