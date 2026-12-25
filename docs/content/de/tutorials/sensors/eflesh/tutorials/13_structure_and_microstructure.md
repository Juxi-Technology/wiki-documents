---
title: "Schritt 13: Blender-Strukturwerkzeuge und offizielle Mikrostrukturressourcen verwenden"
description: "Skripte für Standardteile, geteilte Teile, SO-101-Komponenten, Vorschauen und Geometrieprüfungen sowie Upstream-Mikrostrukturressourcen verstehen."
---

# Schritt 13: Blender-Strukturwerkzeuge und offizielle Mikrostrukturressourcen verwenden

> **Ziel**: Die Skripte für Standardteile, geteilte Teile, SO-101-Komponenten, Vorschauen und Geometrieprüfungen sowie die Upstream-Mikrostrukturressourcen verstehen.
>
> **Voraussetzungen**: Schließen Sie Schritt 01 ab. Für Strukturforschung sind Blender und die entsprechenden Eingabemodelle erforderlich.
>
> **Abschlusszustand**: Das passende Strukturskript und die passende Prüfung sind gewählt, und es ist klar, dass vor der Fertigung Prüfungen im Slicer erforderlich sind.

[Zurück zur Tutorial-Übersicht](README.md)

## 13. Blender-Strukturwerkzeuge (Entwicklernutzung)

Für die tägliche Datenerfassung, die Inferenz und die Schlupfmeldung ist Blender nicht erforderlich. Die folgenden Skripte ändern Strukturen und prüfen die Montagegeometrie; sie erfordern Blender. `lattice.obj` ist ein Platzhalter für die tatsächliche Gitterdatei im OBJ-Format; `out\...` ist ein Beispiel-Ausgabeverzeichnis.

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py`: erzeugt vier Magnettaschen, die Basis und den PCB-Schlitz und exportiert STL- und Blend-Dateien sowie Vorschauen. `--pouch-z`, `--slot-width` und `--slot-depth` passen die Struktur an.
- `make_split_parts.py`: erzeugt das obere Gitter, die Bodenwanne, die Kabelaussparung und eine Schnittvorschau.
- `make_so101_pad.py`, `make_so101_jaw.py` und `make_so101_adapter.py`: erzeugen Pads, Backen und Adapterplatten für SO-101.
- `render_preview.py`: rendert Vorschauen aus einem vorhandenen Strukturmodell.
- `check_axes.py`, `check_slot.py` und `check_split.py`: prüfen die Importausrichtung, den PCB-Schlitz, die Bodenwanne, die Kabelaussparung und die Passung der Teilung.

Die Skripte erzeugen Strukturprototypen. Prüfen Sie vor dem Druck in der Slicer-Software dünne Wände, Überhänge, Stützstrukturen, Magnetpolarität und Toleranzen der PCB-Montage.

## 14. Mikrostrukturressourcen

`microstructure/` enthält den Ablauf zur Erzeugung und zum Druck von eFlesh-Mikrostrukturen. `cut-cell.ipynb` und `regular.ipynb` hängen von C++/CGAL/Eigen-Werkzeugen ab, die unter Linux gebaut werden. Zum Hinzufügen von Magnettaschen wird Blender oder TinkerCAD verwendet; gedruckt wird mit OrcaSlicer und TPU 95A. Die offiziellen STL-Downloads, die das Upstream-Projekt separat anbietet, sind nicht Teil dieses Quellbaums, und es ist nicht garantiert, dass sie zur aktuellen eFlesh-Produktstruktur passen.

## Abschlusskontrolle

- [ ] Es ist bestätigt, dass der tägliche Datenstrom und die Inferenz Blender nicht erfordern
- [ ] Die Strukturskripte lassen sich anhand ihrer Eingaben und Ausgaben auswählen
- [ ] Diese Geometrien sind als Strukturprototypen verstanden, die vor dem Drucken noch geprüft werden müssen

## Nächster Schritt

- Nächstes Tutorial: [Schritt 14: Fehlerbehebung und Befehlsreferenz](14_troubleshooting_reference.md)
- Vorheriges Tutorial: [Schritt 12: Upstream-Schlupftraining und VisuoSkin-Forschungscode verstehen](12_upstream_research.md)
