@echo off
echo Starting MyoForm 3D Anatomical Muscle & Form Coach at http://localhost:8080 ...
start "" http://localhost:8080
python -m http.server 8080
