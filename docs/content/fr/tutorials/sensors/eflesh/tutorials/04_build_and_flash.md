---
title: "Étape 04 : Compiler et programmer le micrologiciel pour les deux variantes"
description: "Compiler le même micrologiciel pour la variante ESP32-S3 et la variante officielle QT Py/SAMD21, puis programmer la carte choisie."
---

# Étape 04 : Compiler et programmer le micrologiciel pour les deux variantes

> **Objectif** : Compiler le même micrologiciel pour la variante ESP32-S3 et la variante officielle QT Py/SAMD21, puis programmer la carte sélectionnée.
>
> **Avant de commencer** : Terminer l'étape 03. PlatformIO et la prise en charge nécessaire des cartes sont disponibles, et le port local réel a été identifié.
>
> **État final** : L'environnement cible termine sa compilation, la carte sélectionnée est programmée et le protocole série fonctionne à 115200 bauds.

[Retour au sommaire des tutoriels](README.md)

## 5. Compilation et programmation du micrologiciel

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

Les deux cartes utilisent le même code source de micrologiciel ; l'environnement de compilation sélectionne l'implémentation correspondante.

L'ESP32-S3 utilise `boards/esp32s3_supermini.json` avec 4 Mo de mémoire Flash et les partitions `default.csv`. Utilisez l'environnement `esp32s3_supermini` fourni avec le projet. Ne le remplacez pas par une configuration générique de 8 Mo ou sans PSRAM.

Après la programmation, les deux variantes communiquent à 115200 bauds. L'ESP32-S3 émet à environ 100 Hz. La variante officielle QT Py conserve son cadencement d'origine.

## Vérifications de fin d'étape

- [ ] L'environnement ESP32-S3 se compile
- [ ] L'environnement officiel QT Py/SAMD21 se compile
- [ ] La variante prévue a été programmée

## Étape suivante

- Tutoriel suivant : [Étape 05 : Vérifier le premier flux et la visualisation en temps réel](05_stream_and_visualize.md)
- Tutoriel précédent : [Étape 03 : Connecter le matériel (variante ESP32-S3 et variante officielle QT Py/SAMD21)](03_hardware_connections.md)
