---
title: "eFlesh-Benutzerhandbuch"
description: "Dieses Projekt ist eine lokale Implementierung des Open-Source-Ansatzes eFlesh für magnetische taktile Sensorik. Dieses Handbuch richtet sich an Kunden und Anwender im Alltag und erklärt Verkabelung, das Flashen der Firmware, Datenerfassung, Kalibrierung, Modellausgaben und Schlupfmeldungen."
---

# eFlesh-Benutzerhandbuch

Offizielle QT-Py/SAMD21-Variante und lokale Variante mit ESP32-S3 Super Mini

> Schritt-für-Schritt-Tutorials: [Geordnete Übersicht der Tutorials](tutorials/README.md)

Dieses Projekt ist eine lokale Implementierung des Open-Source-Ansatzes **eFlesh** zur magnetischen taktilen Sensorik. Dieses Handbuch richtet sich an Kunden und Anwender im Alltag und erläutert Verkabelung, das Flashen der Firmware, Datenerfassung, Kalibrierung, Modellausgaben und Schlupfmeldungen. Die ursprünglichen eFlesh-Autoren, die Veröffentlichung, die Lizenz und die Dateinamen bleiben erhalten.

## 1. Funktionen und Anwendungsbereich

| Funktion | Einstiegspunkt | Verwendung |
|---|---|---|
| ESP32-S3-Controller-Variante | `esp32s3_supermini` | Mit dem Produkt gelieferte lokale Variante; zeichnet mit einer festen Rate von 100 Hz auf |
| Offizielle QT-Py-Variante | `qt_py_samd21` | Für Adafruit QT Py SAMD21 oder den offiziell unterstützten Trinket M0; nutzt den offiziellen USB-Serialpfad und das offizielle Timing |
| Auslesen der Magnetsignale | `check_eflesh_stream.py` | Liest fünf MLX90393-Sensoren aus und gibt 15 Magnetachsen sowie fünf Temperaturfelder aus |
| CSV-Erfassung | `capture_tactile.py` | Speichert Empfangszeitpunkt, Label, Achsendaten und Rauschstatistiken |
| Live-Visualisierung | `visualizer/viz_eflesh.py` | Zeigt magnetische Änderungen an fünf Sensorpositionen und unterstützt das Setzen einer neuen Basislinie |
| Nullastkalibrierung | `calibrate_eflesh.py` | Aktualisiert die Nullast-Basislinie und behält die aktuelle Kanalzuordnung bei |
| Reaktion in Normalenrichtung | `run_characterization.py --model normal` | Zeigt die relative Reaktion in Normalenrichtung auf Krafteinwirkung; kein Wert in Newton oder Gramm |
| Räumliche Reaktion | `run_characterization.py --model spatial` | Nur zur Beobachtung in der Forschung; nicht für Positionierung, Abstandsmessung oder kalibrierte Koordinaten |
| Schlupfmeldung | `run_slip.py` | Gibt auf dem PC einen Alarm bei mechanischer Störung aus. Auch starke Krafteinwirkungen können ihn auslösen. Er ist kein Nachweis für tatsächlichen Schlupf und darf keinen Greifer direkt steuern |
| Scherkraftfunktion | Offizieller Trainings-Workflow | Das offizielle Modell benötigt 30 Eingaben und kann nicht direkt mit einem 5X-PCB betrieben werden |
| Modelltraining | `characterization/train.py` | Entwicklernutzung; trainiert Modelle für Normalenrichtung, räumliche Reaktion oder Scherkraft neu |
| Strukturwerkzeuge | `scripts/make_*.py` | Entwicklernutzung; erfordern Blender und erzeugen Magnettaschen, Basen, geteilte Teile und SO-101-Komponenten |
| Mikrostrukturressourcen | `microstructure/` | Upstream-Entwicklungsressourcen für die Erzeugung und den Druck von Mikrostrukturen |

Die Ausgabe in Normalenrichtung und die räumliche Ausgabe sind Modellwerte ohne Umrechnung in physikalische Maßeinheiten. Für den Produkteinsatz stützen Sie sich auf relative Änderungen und die Bedienhinweise in diesem Handbuch.

## 2. Systemkomponenten

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

Jeder Frame enthält fünf `float32`-Gruppen: `t, x, y, z`. `t` ist die Chiptemperatur, `x/y/z` sind die Magnetachsen. Die Modelle auf dem PC verwenden die 15 Magnetachsen und nicht die Temperatur.

## 3. PC-Umgebung

Windows wird unterstützt. Python 3.10 wird empfohlen. Installieren Sie:

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

Für Firmware-Builds ist PlatformIO 6 erforderlich. PlatformIO lädt die benötigte Plattform, das Framework und den Compiler beim ersten Build herunter. Blender-Skripte erfordern eine separate Blender-Installation und laufen in Blenders Python-Umgebung.

## 4. Hardwareanschlüsse

In den folgenden Befehlen ist `COMx` ein Platzhalter für den tatsächlichen seriellen Port, der im Geräte-Manager angezeigt wird, zum Beispiel `COM3`. Die mitgelieferte Konfiguration verwendet `port: null` und legt keinen Port für einen bestimmten Computer im Voraus fest.

### 4.1 ESP32-S3 Super Mini

Verwenden Sie die Standard-I²C-Pins der Arduino-Variante `esp32s3`:

| 5X-PCB J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **Nur 3,3 V; niemals 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Prüfen Sie die Signalnamen und die Pin-Reihenfolge, statt sich auf die Kabelfarbe zu verlassen. Die mitgelieferte Firmware kommuniziert über natives USB mit der Geräte-ID `VID:PID=303A:1001`. Schalten Sie das Gerät aus, bevor Sie das 5X-PCB ersetzen.

### 4.2 Offizielle QT-Py-SAMD21-Variante

Verwenden Sie ein Adafruit QT Py SAMD21 (Produkt 4600) oder ein Trinket M0. Verbinden Sie das 5X-PCB über ein Qwiic/STEMMA-Kabel mit der Platine und verbinden Sie die Platine per USB-C mit dem PC. In dieser Variante verwendet die Firmware automatisch den offiziellen Pfad `SERIAL_PORT_USBVIRTUAL`.

## 5. Build und Flashen

```powershell
cd eFlesh\arduino\5X_eflesh_stream

# Build for ESP32-S3
pio run -e esp32s3_supermini

# Flash ESP32-S3; replace with the actual port
pio run -e esp32s3_supermini -t upload --upload-port COMx

# Build for official QT Py SAMD21
pio run -e qt_py_samd21
```

Beide Platinen verwenden denselben Firmware-Quellcode; die Build-Umgebung wählt die passende Implementierung aus.

ESP32-S3 verwendet `boards/esp32s3_supermini.json` mit 4 MB Flash und den `default.csv`-Partitionen. Verwenden Sie die mit dem Projekt gelieferte Umgebung `esp32s3_supermini`. Ersetzen Sie sie nicht durch eine generische 8-MB-Konfiguration oder eine Konfiguration ohne PSRAM.

Nach dem Flashen verwenden beide Varianten 115200 Baud. ESP32-S3 liefert Daten mit etwa 100 Hz. Die offizielle QT-Py-Variante behält ihr ursprüngliches Timing.

## 6. Datenauslese und Live-Visualisierung

Führen Sie die folgenden Befehle im Projektstammverzeichnis aus:

```powershell
cd eFlesh

# Check data reading
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# Open live visualization
python visualizer\viz_eflesh.py --port COMx
```

Das Leseprogramm zeigt Port, Framerate, Wertebereich sowie die Mittelwerte von Temperatur und X/Y/Z für S0–S4 an. Ein normaler ESP32-S3-Datenstrom liegt bei etwa 100 Hz, und alle fünf Sensoren sollten normale Werte liefern, ohne längere Phasen mit Nullwerten oder dauerhaft auffällige Werte.

Das Visualisierungsfenster zeigt magnetische Änderungen an fünf Sensorpositionen: Grüne Linien zeigen XY-Änderungen, rote Kreise zeigen Z-Änderungen, und `No Contact` erscheint, wenn die Gesamtänderung klein ist. Klicken Sie in das Fenster oder drücken Sie `B`, um eine neue Basislinie zu setzen. Schließen Sie das Fenster, um das Programm zu beenden. Beenden Sie vor dem Start der Visualisierung andere Programme, die den seriellen Port verwenden.

## 7. CSV-Daten erfassen

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

Die Spalten sind `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` erfasst, wann der PC den Frame empfangen hat.

Am Ende meldet das Programm Frame-Anzahl, Rate und Dauer und listet den Mittelwert zu Beginn, den Mittelwert am Ende sowie die Standardabweichung für jede Achse auf. Mit diesen Werten prüfen Sie das Rauschen im Ruhezustand und die Drift der Basislinie.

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

## 11. Modelltraining (Entwicklernutzung)

Für den täglichen Gebrauch ist kein Modelltraining erforderlich. Um mit eigenen Daten neu zu trainieren, verwenden Sie `characterization/train.py`. Sichern Sie zuerst die vorhandenen Gewichte im Verzeichnis `artifacts`.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

Der Trainer liest `states.csv` und `sensor_post_baselines.csv` und speichert `eflesh_<mode>_mlp128.pt`.

- `normal` verwendet 15 Eingaben und gibt eine relative Reaktion in Normalenrichtung aus.
- `spatial` verwendet 15 Eingaben und gibt eine dreiachsige räumliche Reaktion für die Forschung aus.
- `shear`: Die offiziellen Daten verwenden 30 Eingaben. Ein 5X-PCB kann das offizielle Scherkraftmodell weder direkt trainieren noch betreiben; erforderlich sind zwei taktile Eingaben oder eine angepasste Modellstruktur.

## 12. Upstream-Forschung und Ressourcen zur Strukturentwicklung

Die Roboterdemo in `slip_detection/` erfordert einen Stretch-Roboter, Kameras, AnySkin/reskin-Dienste, `openteach` und weitere externe Infrastruktur. `visuoskin/` ist ein separates Forschungsmodul für visuotaktile Policies. Die Standardkonfiguration erfordert vier Kameraperspektiven, zwei taktile 15-D-Sensoren, xArm-Demonstrationen und eine GPU; einsatzfertige Policy-Gewichte sind nicht enthalten. Diese Ressourcen richten sich an Entwickler und gehören nicht zum täglichen Betrieb.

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

## 16. Sicherheit und Einschränkungen

- Verbinden Sie VDD **nur mit 3,3 V**, niemals mit 5 V.
- N52-Magnete sind gekapselt und benötigen keine Stromversorgung. Zerlegen, erhitzen oder durchstechen Sie sie nicht. Halten Sie sie von Kindern, Magnetkarten, medizinischen Implantaten und feldempfindlichen Geräten fern.
- Motoren, magnetische Encoder, Lautsprecher, starke Magnetwerkzeuge und ferromagnetische Materialien können die Messwerte stören.
- Die Reaktion in Normalenrichtung ist kein kalibrierter Wert in Newton oder Gramm. Die räumliche Reaktion ist keine Grundlage für Positionierung oder Dimensionsmessung. Ein Schlupfalarm allein ist kein Nachweis für tatsächlichen Schlupf und darf nicht als Steuersignal für einen Aktor verwendet werden.
- Inferenz auf dem Board, Schlupfalarme auf dem Board, Wi-Fi/BLE-Datenübertragung und Greifersteuerung werden nicht bereitgestellt.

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

