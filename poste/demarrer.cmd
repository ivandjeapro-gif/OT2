@echo off
rem OreTracking V2 - demarrage des serveurs (dashboard :8100 + passerelle :8101) par la tache planifiee.
rem Lance poste\superviseur.py, qui lance lanceur.py SANS console et le RELANCE s'il s'arrete (28/11).
rem Journaux : data\lanceur.log (serveurs), data\superviseur.log (erreurs du superviseur seulement). %1 = chemin complet de python.exe (pose par installer_poste.ps1).
setlocal
cd /d "%~dp0.."
set "PY=%~1"
if "%PY%"=="" set "PY=python"
rem 01/12 : le superviseur est lance SANS console (pythonw) et detache : un Ctrl+C ou la fermeture de la console de
rem la tache ne peut plus le tuer (constate le 28/11 et le 01/12, resultat 0xC000013A). La tache se termine aussitot,
rem le superviseur continue ; une seule instance (verrou 127.0.0.1:8199).
set "PYW=%PY%"
for %%I in ("%PY%") do if exist "%%~dpIpythonw.exe" set "PYW=%%~dpIpythonw.exe"
start "" /b "%PYW%" -u poste\superviseur.py < nul >> "data\superviseur.log" 2>&1
exit /b 0
