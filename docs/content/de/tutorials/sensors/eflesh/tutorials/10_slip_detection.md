---
title: "Schritt 10: Schlupfmeldung verwenden und Geltungsbereich des Alarms verstehen"
description: "Die Funktion zur Schlupfmeldung ausführen und verstehen, dass ein Alarm nur auf eine mechanische Störung hinweist."
---

# Schritt 10: Schlupfmeldung verwenden und Geltungsbereich des Alarms verstehen

> **Ziel**: Die Funktion zur Schlupfmeldung ausführen und verstehen, dass ein Alarm nur auf eine mechanische Störung hinweist.
>
> **Voraussetzungen**: Schließen Sie Schritt 07 ab; das System ist kalibriert und die Datei des Schlupfklassifikators ist verfügbar.
>
> **Abschlusszustand**: Die Schlupfmeldungsfunktion läuft; Alarme steuern keinen Greifer und belegen allein keinen tatsächlichen Schlupf.

[Zurück zur Tutorial-Übersicht](README.md)

## 10. Schlupfmeldung

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

Das Programm liest 15 Magnetachsen, wendet eine Glättung und ein Zeitfenster an und gibt eine Schlupfmeldung auf dem PC aus. Bei einem Alarm gibt das Terminal `SLIP ALARM` aus und zeichnet das Ergebnis in der angegebenen CSV-Datei auf.

Verwendung:

- Diese Funktion zeigt eine schnelle Änderung des Kontaktzustands an. Sie sollte nicht dauerhaft Alarm auslösen, während das Objekt ruhig liegt oder normal gehalten wird.
- Auch starke Krafteinwirkungen, schnelles Loslassen oder Stöße können einen Alarm auslösen. Ein Alarm bedeutet, dass eine deutliche Störung erkannt wurde; er belegt für sich genommen nicht, dass ein Objekt rutscht.
- Das Programm verbindet sich nicht mit einem Greifer und steuert keinen. Verwenden Sie den Alarm nicht direkt zum Öffnen eines Greifers, zum Auslösen eines Notstopps oder zum Ansteuern eines anderen Aktors.
- Beobachten Sie für eine bestimmte Greifaufgabe das Alarmverhalten bei tatsächlicher Geschwindigkeit, Kraft und Kontaktmaterial, bevor Sie über die Verwendung entscheiden.

## Abschlusskontrolle

- [ ] Das Skript liest die Konfiguration und führt die Inferenz mit 50 Hz durch
- [ ] Es ist klar, dass auch starke Krafteinwirkungen Alarme auslösen
- [ ] Der Alarm ist nicht direkt mit einem Aktor verbunden

## Nächster Schritt

- Nächstes Tutorial: [Schritt 11: Die offiziellen Charakterisierungsmodelle trainieren](11_characterization_training.md)
- Vorheriges Tutorial: [Schritt 09: Inferenz für Normalkraft und räumliche Position ausführen](09_model_inference.md)
