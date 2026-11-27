# MyoForm 3D Lab — Anatomical Muscle Motion & Beginner Form Coach

An interactive 3D muscle physiology and workout biomechanics visualizer built with Three.js to help beginners learn proper exercise form, understand eccentric stretching vs. concentric contraction, and diagnose common compensations.

## Features

- **Warm Beige Anatomical UI**: Clean editorial-anatomical workspace designed for intuitive exploration.
- **360° Skinless Écorché 3D Human Model**: Rotate 360°, inspect skeletal landmarks and striated muscle bellies, and click any of the **12 muscle groups** to discover attachments, biomechanical actions, and top exercises.
- **Step-by-Step Biomechanical Motion**: Watch exercises step by step (such as puffing out the chest and depressing the shoulder blades in *Barbell Bench Press*) with real-time **Contraction (Crimson)**, **Stretching (Cerulean Blue)**, and **Stabilizer (Amber)** highlighting plus live telemetry meters.
- **Interactive Common Mistakes & "Feel It in the Wrong Muscle" Fixer**: Click directly on a compensating muscle on the 3D human body (e.g., *Front Delt* or *Biceps* during Bench Press) to see what is going wrong and toggle **Show How to Fix (3D)** to watch the corrected form.

## Local Development

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.
