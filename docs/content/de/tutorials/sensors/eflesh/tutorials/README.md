---
title: "eFlesh-Schritt-für-Schritt-Tutorials"
description: "Diese Reihe stellt die Bedienanleitung als 14 aufeinander aufbauende Tutorials bereit. Jede Lektion nennt Ziel, Voraussetzungen, Vorgehen und Abschlusskontrolle."
---

# eFlesh-Schritt-für-Schritt-Tutorials

Diese Reihe stellt die Bedienanleitung in 14 aufeinander aufbauenden Tutorials vor. Jede Lektion nennt ihr Ziel, die Voraussetzungen, das Vorgehen und die Abschlusskontrolle. Das vollständige Handbuch ist das [eFlesh-Benutzerhandbuch](../eFlesh_User_Guide.md).

Führen Sie alle Befehle im Projektstammverzeichnis `eFlesh` aus. `COMx` ist ein Platzhalter für den seriellen Port und muss vor der Ausführung durch den tatsächlichen lokalen Port ersetzt werden. Die mitgelieferte Konfiguration verwendet `port: null` und wählt keinen Port vor.

Wählen Sie die Controller-Variante in Schritt 03. Nachdem Sie ESP32-S3 Super Mini oder das offizielle QT Py/SAMD21 gewählt haben, bauen und flashen Sie in Schritt 04 die passende Umgebung.

| Reihenfolge | Tutorial | Lernziel | Wann verwenden |
|---|---|---|---|
| 01 | [System und Anwendungsbereich](01_project_overview.md) | Signalweg, Einstiegspunkte der Funktionen und Anwendungsbereich verstehen | Erforderlich |
| 02 | [Umgebung und Sicherheit](02_environment_and_safety.md) | PC-Abhängigkeiten installieren und Sicherheits- sowie Ausgabegrenzen prüfen | Erforderlich |
| 03 | [Hardwareanschlüsse](03_hardware_connections.md) | ESP32-S3 oder offizielles QT Py/SAMD21 verkabeln | Erforderlich; eine Variante wählen |
| 04 | [Build und Flashen](04_build_and_flash.md) | Die ausgewählte Umgebung bauen und flashen | Erforderlich |
| 05 | [Daten lesen und visualisieren](05_stream_and_visualize.md) | Live-Daten anzeigen und die PC-Verbindung bestätigen | Erforderlich |
| 06 | [CSV-Erfassung](06_capture_csv.md) | Daten speichern und Rauschstatistiken prüfen | Empfohlen |
| 07 | [Nullastkalibrierung und aktuelle Zuordnung](07_calibration_and_mapping.md) | Nullast-Basislinie aktualisieren und die aktuelle Zuordnung beibehalten | Nach Änderungen an der Baugruppe oder bei Drift erforderlich |
| 08 | [Nullfeldvergleich beim Platinentausch](08_compare_boards.md) | Unbelastete Daten verschiedener 5X-Platinen vergleichen | Beim Platinentausch |
| 09 | [Reaktionen in Normalenrichtung und räumliche Reaktionen](09_model_inference.md) | Modelle ausführen und Ausgaben richtig interpretieren | Bei Verwendung der Inferenz |
| 10 | [Schlupfmeldung](10_slip_detection.md) | Die Meldungsfunktion ausführen und ihren Alarmumfang verstehen | Bei Bedarf |
| 11 | [Modelltraining](11_characterization_training.md) | Modelle mit eigenen Daten neu trainieren | Entwicklernutzung |
| 12 | [Forschungs- und Strukturentwicklungsressourcen](12_upstream_research.md) | Anforderungen an Roboterdemos und VisuoSkin prüfen | Entwicklerreferenz |
| 13 | [Struktur- und Mikrostrukturwerkzeuge](13_structure_and_microstructure.md) | Blender-Skripte und Mikrostrukturressourcen verwenden | Entwicklernutzung |
| 14 | [Häufige Probleme und Befehlsreferenz](14_troubleshooting_reference.md) | Häufige Probleme lösen und Befehle nachschlagen | Referenz |

## Empfohlene Reihenfolge

- **Grundlegende Nutzung**: 01 → 02 → 03 → 04 → 05.
- **Daten erfassen und Modelle verwenden**: 01 → 02 → 03 → 04 → 05 → 06 → 07 → 09.
- **5X-PCB ersetzen**: 07 abschließen, 08 ausführen, anschließend neu kalibrieren und die Kraftrichtungen bestätigen.
- **Schlupfmeldung**: 07 abschließen, dann zu 10 wechseln.
- **Entwicklung und Training**: 01–05 abschließen, dann je nach Bedarf 11–13 verwenden.
- **Fehlerbehebung**: siehe 14.

