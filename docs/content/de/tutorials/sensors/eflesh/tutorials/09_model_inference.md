---
title: "Schritt 09: Inferenz für Normalkraft und räumliche Position ausführen"
description: "MLP128-Checkpoints auf dem PC laden und Bedeutung, Status und Grenzen beider Ausgabetypen verstehen."
---

# Schritt 09: Inferenz für Normalkraft und räumliche Position ausführen

> **Ziel**: MLP128-Checkpoints auf dem PC laden und Bedeutung, Status und Grenzen beider Ausgabetypen verstehen.
>
> **Voraussetzungen**: Schließen Sie Schritt 07 ab. Die Laufzeitkonfiguration und die Modell-Checkpoints sind verfügbar, und der tatsächliche lokale Port ist eingetragen.
>
> **Abschlusszustand**: Die Inferenz läuft und kann CSV speichern; die Ausgabe in Normalenrichtung wird als relative Reaktion verwendet, und die räumliche Ausgabe dient nur der Beobachtung in der Forschung.

[Zurück zur Tutorial-Übersicht](README.md)

## 9. Reaktionen in Normalenrichtung und räumliche Reaktionen

```powershell
# Run normal and spatial models until Ctrl+C
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# Run for 10 seconds
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

Wenn Sie nur das Modell der Normalenrichtung ausführen möchten, ändern Sie `--model both` in `--model normal`. Wenn Sie nur das räumliche Modell ausführen möchten, verwenden Sie `--model spatial`.

Das Programm liest 15 Magnetachsen, wendet die konfigurierte Reihenfolge und die Vorzeichen an, zieht die Nullast-Basislinie ab und gibt eine eindimensionale Reaktion in Normalenrichtung oder eine dreidimensionale räumliche Reaktion aus. Die Modelle laufen auf dem PC; das Entwicklungsboard erfasst nur die Magnetsignale.

- **Reaktion in Normalenrichtung**: Der Wert steigt während einer Krafteinwirkung an und fällt nach dem Loslassen wieder ab. Er wird nicht in Newton oder Gramm umgerechnet. Verwenden Sie ihn für die Kraftrichtung und relative Änderungen, nicht als kalibrierten Kraftwert.
- **Räumliche Reaktion**: Die Ausgabe ist eine dreiachsige `x/y/z`-Änderung zur Beobachtung in der Forschung. Eine verlässliche Zuordnung von Positionen zu Zahlenwerten ist nicht belegt. Verwenden Sie sie nicht für Dimensionsmessungen, präzise Positionierung oder eine geschlossene Regelung.

Wenn `--csv` gesetzt ist, enthält die Vorhersagedatei die Zeit, 15 zugeordnete Deltas, die Ausgabe in Normalenrichtung und räumliche `x/y/z`-Werte.

## Abschlusskontrolle

- [ ] Der Modus normal oder both lässt sich ausführen
- [ ] Die CSV enthält Zeit, 15 zugeordnete Deltas und Modellausgaben
- [ ] Die Ausgabe in Normalenrichtung wird nicht als N/g interpretiert, und die räumliche Ausgabe wird nicht als kalibrierte Koordinaten behandelt

## Nächster Schritt

- Nächstes Tutorial: [Schritt 10: Schlupfmeldung verwenden und Geltungsbereich des Alarms verstehen](10_slip_detection.md)
- Vorheriges Tutorial: [Schritt 08: Nullfeld-Basislinien verschiedener 5X-Platinen vergleichen](08_compare_boards.md)
