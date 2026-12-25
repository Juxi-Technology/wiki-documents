---
title: "Schritt 12: Upstream-Schlupftraining und VisuoSkin-Forschungscode verstehen"
description: "Erkennen, welcher Code zu Upstream-Forschungsprojekten gehört und welche externe Robotik- und Trainingsinfrastruktur sie voraussetzen."
---

# Schritt 12: Upstream-Schlupftraining und VisuoSkin-Forschungscode verstehen

> **Ziel**: Bestimmen, welcher Code zu Upstream-Forschungsprojekten gehört und welche externe Robotik- und Trainingsinfrastruktur sie voraussetzen.
>
> **Voraussetzungen**: Schließen Sie Schritt 01 ab. Dies ist ein optionaler Forschungspfad und setzt keine vorhandene Roboterumgebung voraus.
>
> **Abschlusszustand**: Es ist klar, dass die Upstream-Schlupfdemo und VisuoSkin keine Ein-Klick-Funktionen für das aktuelle ESP32-S3-Setup mit einem einzelnen Datenstrom sind.

[Zurück zur Tutorial-Übersicht](README.md)

## 12. Upstream-Forschung und Ressourcen zur Strukturentwicklung

Die Roboterdemo in `slip_detection/` erfordert einen Stretch-Roboter, Kameras, AnySkin/reskin-Dienste, `openteach` und weitere externe Infrastruktur. `visuoskin/` ist ein separates Forschungsmodul für visuotaktile Policies. Die Standardkonfiguration erfordert vier Kameraperspektiven, zwei taktile 15-D-Sensoren, xArm-Demonstrationen und eine GPU; einsatzfertige Policy-Gewichte sind nicht enthalten. Diese Ressourcen richten sich an Entwickler und gehören nicht zum täglichen Betrieb.

## Abschlusskontrolle

- [ ] Die für die Stretch-Demo erforderlichen externen Dienste und Abhängigkeiten sind verstanden
- [ ] Die Standardanforderungen von VisuoSkin an mehrere Kameras, zwei taktile Sensoren und Roboterdaten sind verstanden
- [ ] Code ohne Policy-Checkpoints wird nicht als einsatzbereite Funktion behandelt

## Nächster Schritt

- Nächstes Tutorial: [Schritt 13: Blender-Strukturwerkzeuge und offizielle Mikrostrukturressourcen verwenden](13_structure_and_microstructure.md)
- Vorheriges Tutorial: [Schritt 11: Die offiziellen Charakterisierungsmodelle trainieren](11_characterization_training.md)
