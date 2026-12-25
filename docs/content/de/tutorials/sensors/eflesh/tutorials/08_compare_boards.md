---
title: "Schritt 08: Nullfeld-Basislinien verschiedener 5X-Platinen vergleichen"
description: "Beim Ersetzen eines 5X-PCB die Offsets, Temperatur, Rauschen und Korrelation der Platinen anhand getrennter Snapshots vergleichen."
---

# Schritt 08: Nullfeld-Basislinien verschiedener 5X-Platinen vergleichen

> **Ziel**: Beim Ersetzen eines 5X-PCB die Offsets, Temperatur, Rauschen und Korrelation der Platinen anhand getrennter Snapshots vergleichen.
>
> **Voraussetzungen**: Schließen Sie Schritt 07 ab und bereiten Sie Nullast-Snapshots für zwei Platinen vor. Führen Sie diesen Schritt beim Austausch einer Platine durch, nicht bei jedem Start.
>
> **Abschlusszustand**: Für beide Platinen liegt ein Nullfeld-Vergleichsergebnis vor, und die Korrelation ist kein Ersatz für die Bestätigung der Kraftrichtungen.

[Zurück zur Tutorial-Übersicht](README.md)

## 8. Kalibrierung und Hardwaretausch

### 8.3 Nullfelddaten verschiedener 5X-Platinen vergleichen

Um zwei Platinen zu vergleichen, speichern Sie für jede Platine einen eigenen Snapshot und lassen Sie die aktive Laufzeitkonfiguration unverändert:

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

Das Ergebnis listet Nullfeld-Offsets, Rauschen, Temperatur und Korrelation für jeden Sensor auf. Dieses Werkzeug vergleicht nur unbelastete Daten und bestimmt keine Kraftrichtungen. Kalibrieren Sie eine neue Platine vor der Inferenz neu und bestätigen Sie die Richtungszuordnung.

## Abschlusskontrolle

- [ ] Jede Platine hat einen eigenen Snapshot
- [ ] Der Bericht enthält Offsets, Temperatur, Rausch-RMS und Korrelation
- [ ] Kein alter Snapshot wird für die Inferenz in Normalenrichtung mit einer Ersatzplatine verwendet

## Nächster Schritt

- Nächstes Tutorial: [Schritt 09: Inferenz für Normalkraft und räumliche Position ausführen](09_model_inference.md)
- Vorheriges Tutorial: [Schritt 07: Nullast-Basislinie aufzeichnen und aktuelle Zuordnung prüfen](07_calibration_and_mapping.md)
