---
title: "Schritt 07: Nullast-Basislinie aufzeichnen und aktuelle Zuordnung prüfen"
description: "Die Nullast-Basislinie ohne Kontakt aktualisieren und dabei die aktuelle Kanalzuordnung beibehalten."
---

# Schritt 07: Nullast-Basislinie aufzeichnen und aktuelle Zuordnung prüfen

> **Ziel**: Die Nullast-Basislinie ohne Kontakt aktualisieren und dabei die aktuelle Kanalzuordnung beibehalten.
>
> **Voraussetzungen**: Schließen Sie Schritt 05 ab. Entfernen Sie jeden Kontakt, lassen Sie die Baugruppe aufwärmen und halten Sie sie still.
>
> **Abschlusszustand**: Die Nullast-Basislinie ist in der Konfiguration aktualisiert, während die Zuordnungsreihenfolge und die Vorzeichen nicht durch eine Vermutung überschrieben werden.

[Zurück zur Tutorial-Übersicht](README.md)

## 8. Kalibrierung und Hardwaretausch

### 8.1 Nullastkalibrierung

Entfernen Sie jeden Kontakt, halten Sie die Baugruppe still und lassen Sie sie vor dem Ausführen einige Minuten aufwärmen:

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` behält die aktuelle Kanalreihenfolge und die Vorzeichen bei und aktualisiert nur den Port, die Nullast-Basislinie und die Kalibrierstatistiken. Führen Sie die Nullastkalibrierung erneut durch, nachdem Sie den PC-Port geändert haben, die Struktur eine stabile Temperatur erreicht hat oder Sie eine Drift der Basislinie korrigiert haben.

### 8.2 Zuordnung und Platinentausch

Die mitgelieferte `scripts/eflesh_runtime_config.json` enthält bereits die Kanalreihenfolge, die XYZ-Vorzeichen und die Nullast-Basislinie für die montierte Einheit. Die Inferenz in Normalenrichtung und die räumliche Inferenz verwenden diese Konfiguration direkt.

Wenn das 5X-PCB ersetzt wird oder sich die Ausrichtung des PCB, die Magnetpolarität, die Verdrahtungsreihenfolge oder die Reihenfolge der Sensoradressen ändern, bestätigen Sie die Kanalzuordnung und die Kraftrichtungen erneut. Verwenden Sie die Konfiguration einer alten Platine nicht direkt für die Inferenz mit einer neuen Platine.

## Abschlusskontrolle

- [ ] Die Baugruppe war während der Aufnahme unbelastet und ruhig
- [ ] Die Kalibrierung meldet weiterhin die Zuordnung [2,3,4,0,1] und die Vorzeichen [+1,-1,-1]
- [ ] Die Konfiguration hat die neue Basislinie sowie die Rausch- und Temperaturstatistiken gespeichert

## Nächster Schritt

- Nächstes Tutorial: [Schritt 08: Nullfeld-Basislinien verschiedener 5X-Platinen vergleichen](08_compare_boards.md)
- Vorheriges Tutorial: [Schritt 06: CSV-Daten erfassen und prüfen](06_capture_csv.md)
