---
title: "Schritt 14: Fehlerbehebung und Befehlsreferenz"
description: "Häufige Symptome diagnostizieren und die Befehle aller Stufen an einer Stelle nachschlagen."
---

# Schritt 14: Fehlerbehebung und Befehlsreferenz

> **Ziel**: Häufige Symptome diagnostizieren und die Befehle jeder Stufe an einer Stelle nachschlagen.
>
> **Voraussetzungen**: Schließen Sie die Schritte bis zur aktuellen Stufe der Reihe nach ab und verwenden Sie dann bei einem Problem den passenden Eintrag.
>
> **Abschlusszustand**: Prüfen Sie zuerst Stromversorgung, Verkabelung, Port und Baudrate, bevor Sie Firmware-, Basislinien- oder Modellprobleme diagnostizieren.

[Zurück zur Tutorial-Übersicht](README.md)

## 15. Häufige Probleme

| Symptom | Prüfung und Maßnahme |
|---|---|
| Kein COM-Port | Datenkabel und USB-Modus prüfen. Der Windows-Geräte-Manager sollte ein serielles USB-Gerät mit `303A:1001` anzeigen. Mit `esptool chip_id` prüfen Sie den Chip ohne Schreibzugriff. |
| Port vorhanden, aber es kommen keine Daten an | Prüfen Sie, ob eine andere Software den Port verwendet und ob die Firmware dieses Projekts geflasht ist. Verwenden Sie bei ESP32-S3 die Option USB CDC On Boot oder den korrekten UART. |
| Framerate liegt nicht bei 100 Hz | Prüfen Sie, ob ESP32-S3 die Umgebung `esp32s3_supermini` und die im Projekt enthaltene Board-Definition verwendet. |
| Einige Kanäle bleiben auf null oder alle liefern auffällige Werte | Schalten Sie das Gerät aus und prüfen Sie 3,3 V, GND, SDA/SCL, Steckverbinder und Sensoranschlüsse. |
| Rauschen oder Basislinie driftet langsam | Lassen Sie die Baugruppe einige Minuten aufwärmen, belassen Sie sie dabei unbelastet und ruhig und kalibrieren Sie dann neu. Halten Sie während der Verwendung Hände, ferromagnetische Gegenstände und starke Magnetwerkzeuge fern. |
| Reaktion in Normalenrichtung oder räumliche Reaktion wirkt falsch | Prüfen Sie Reihenfolge und Vorzeichen in `scripts/eflesh_runtime_config.json`. Bestätigen Sie, dass die Ausrichtung des PCB, die Magnetpolarität und die Verdrahtungsreihenfolge unverändert sind. |
| Die Ausgabe in Normalenrichtung ist unbelastet leicht negativ | Das Modell hat einen Nullast-Offset. Kalibrieren Sie im unbelasteten und stabilen Zustand neu. Die Ausgabe ist kein kalibrierter Kraftwert. |
| Die räumliche Ausgabe ändert sich sprunghaft | Die Eingabe liegt außerhalb des geeigneten Bereichs des räumlichen Modells. Verringern Sie die Druckkraft. Die räumliche Ausgabe dient nur der Beobachtung in der Forschung. |
| Schlupfmeldung erscheint im Ruhezustand oder bei starker Krafteinwirkung | Prüfen Sie im Ruhezustand zuerst die Anschlüsse und die Basislinie. Bei starker Krafteinwirkung ist der Alarm ein Störungshinweis und belegt keinen tatsächlichen Schlupf. |

## 17. Befehlsindex

```powershell
cd eFlesh
mkdir data -Force
python scripts\check_eflesh_stream.py --port COMx --seconds 5
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\capture.csv --label test
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25
python scripts\run_slip.py --port COMx --seconds 0
python visualizer\viz_eflesh.py --port COMx
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

Dieses Repository ist die lokale Entwicklungsversion von eFlesh. Die ursprüngliche eFlesh-Veröffentlichung, der Code, die Lizenz und die ursprünglichen Modelldateinamen werden weiterhin den jeweiligen Quellen zugeschrieben.

## Abschlusskontrolle

- [ ] Bei seriellen Problemen werden zuerst der Geräte-Manager und belegte Ports geprüft
- [ ] Bei Datenproblemen werden zuerst 3,3 V, Verkabelung und Sensorinitialisierung geprüft
- [ ] Jedes COMx in kopierten Befehlen ist durch den tatsächlichen lokalen Port ersetzt

## Nächster Schritt

- Sie haben das Ende der geordneten Reihe erreicht; kehren Sie zur [Tutorial-Übersicht](README.md) zurück oder verwenden Sie [Fehlerbehebung und Befehle](14_troubleshooting_reference.md).
- Vorheriges Tutorial: [Schritt 13: Blender-Strukturwerkzeuge und offizielle Mikrostrukturressourcen verwenden](13_structure_and_microstructure.md)
