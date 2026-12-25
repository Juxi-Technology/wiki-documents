---
title: "Guide d'utilisation eFlesh"
description: "Ce projet est une implémentation locale de l'approche open source de perception tactile magnétique eFlesh. Ce guide s'adresse aux clients et aux utilisateurs au quotidien et explique le câblage, la programmation du micrologiciel, l'acquisition des données, l'étalonnage, les sorties des modèles et les notifications de glissement."
---

# Guide d'utilisation eFlesh

Variante officielle QT Py/SAMD21 et variante locale ESP32-S3 Super Mini

> Tutoriels pas à pas : [sommaire ordonné des tutoriels](tutorials/README.md)

Ce projet est une implémentation locale de l'approche open source de perception tactile magnétique **eFlesh**. Ce guide s'adresse aux clients et aux utilisateurs au quotidien et explique le câblage, la programmation du micrologiciel, l'acquisition des données, l'étalonnage, les sorties des modèles et les notifications de glissement. Les références aux auteurs d'origine d'eFlesh, à l'article, à la licence et aux noms de fichiers sont conservées.

## 1. Fonctions et périmètre

| Fonction | Point d'entrée | Utilisation |
|---|---|---|
| Variante de contrôleur ESP32-S3 | `esp32s3_supermini` | Variante locale fournie avec le produit ; acquisition à une fréquence fixe de 100 Hz |
| Variante officielle QT Py | `qt_py_samd21` | Pour une carte Adafruit QT Py SAMD21 ou une carte Trinket M0 officiellement prise en charge ; utilise le chemin série USB et le cadencement officiels |
| Lecture des signaux magnétiques | `check_eflesh_stream.py` | Lit cinq capteurs MLX90393 et fournit 15 axes magnétiques ainsi que cinq champs de température |
| Acquisition CSV | `capture_tactile.py` | Enregistre l'heure de réception, l'étiquette, les données d'axes et les statistiques de bruit |
| Visualisation en temps réel | `visualizer/viz_eflesh.py` | Affiche les variations magnétiques aux cinq positions des capteurs et permet de définir une nouvelle ligne de base |
| Étalonnage à vide | `calibrate_eflesh.py` | Met à jour la ligne de base à vide tout en conservant la correspondance actuelle des canaux |
| Réponse normale | `run_characterization.py --model normal` | Affiche la réponse normale relative à un appui ; ne donne pas une valeur en newtons ou en grammes |
| Réponse spatiale | `run_characterization.py --model spatial` | Réservée à l'observation en recherche ; ne convient pas au positionnement, à la mesure de distance ni à des coordonnées étalonnées |
| Notification de glissement | `run_slip.py` | Émet une alerte côté PC en cas de perturbation mécanique. Des appuis forts peuvent aussi la déclencher. Elle ne prouve pas un glissement réel et ne doit pas commander directement une pince |
| Fonction de force de cisaillement | Procédure officielle d'entraînement | Le modèle officiel nécessite 30 entrées et ne peut pas être exécuté directement sur une seule carte 5X |
| Entraînement des modèles | `characterization/train.py` | Usage développeur ; réentraîne les modèles normal, spatial ou de cisaillement |
| Outils de structure | `scripts/make_*.py` | Usage développeur ; nécessitent Blender et génèrent des logements d'aimants, des bases, des pièces en deux parties et des composants SO-101 |
| Ressources de microstructure | `microstructure/` | Ressources de développement amont pour la génération et l'impression de microstructures |

Les sorties normale et spatiale sont des valeurs de modèle sans conversion en unités de mesure physiques. Pour l'utilisation du produit, fiez-vous aux variations relatives et aux consignes d'utilisation de ce manuel.

## 2. Composants du système

```text
contact or deformation
→ TPU 95A structure and four encapsulated N52 magnets
→ 5X magnetic sensor PCB with five MLX90393 devices
→ ESP32-S3 or official QT Py SAMD21
→ serial data at 115200 baud
→ PC application
```

Chaque trame contient cinq groupes `float32` : `t, x, y, z`. `t` correspond à la température de la puce et `x/y/z` aux axes magnétiques. Les modèles exécutés sur l'hôte utilisent les 15 axes magnétiques et n'utilisent pas la température.

## 3. Environnement du PC

Windows est pris en charge. Python 3.10 est recommandé. Installez :

```powershell
python -m pip install pyserial numpy scipy torch scikit-learn
python -m pip install pillow pygame matplotlib anyskin reskin-sensor
```

La compilation du micrologiciel nécessite PlatformIO 6. PlatformIO télécharge la plateforme, le framework et le compilateur nécessaires lors de la première compilation. Les scripts Blender nécessitent une installation distincte de Blender et s'exécutent dans l'environnement Python de Blender.

## 4. Connexions matérielles

Dans les commandes ci-dessous, `COMx` est un espace réservé pour le port série réel affiché dans le Gestionnaire de périphériques, par exemple `COM3`. La configuration fournie utilise `port: null` et ne présélectionne aucun port pour un ordinateur particulier.

### 4.1 ESP32-S3 Super Mini

Utilisez les broches I²C par défaut de la variante Arduino `esp32s3` :

| Carte PCB 5X J1 | ESP32-S3 |
|---|---|
| GND | GND |
| VDD | **3,3 V uniquement ; jamais 5 V** |
| SDA | GPIO8 |
| SCL | GPIO9 |

Vérifiez les noms des signaux et l'ordre des broches plutôt que de vous fier à la couleur des fils. Le micrologiciel fourni communique via l'USB natif avec l'identifiant `VID:PID=303A:1001`. Coupez l'alimentation avant de remplacer la carte PCB 5X.

### 4.2 Variante officielle QT Py SAMD21

Utilisez une carte Adafruit QT Py SAMD21 (produit 4600) ou Trinket M0. Reliez la carte PCB 5X à la carte contrôleur avec un câble Qwiic/STEMMA, puis reliez la carte contrôleur au PC avec un câble USB-C. Sur cette variante, le micrologiciel utilise automatiquement le chemin officiel `SERIAL_PORT_USBVIRTUAL`.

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

## 6. Lecture des données et visualisation en temps réel

Exécutez les commandes depuis la racine du projet :

```powershell
cd eFlesh

# Check data reading
python scripts\check_eflesh_stream.py --port COMx --seconds 5

# Open live visualization
python visualizer\viz_eflesh.py --port COMx
```

Le programme de lecture affiche le port, la fréquence de trame, la plage de valeurs ainsi que les moyennes de température et d'axes X/Y/Z pour S0 à S4. Un flux ESP32-S3 normal se situe autour de 100 Hz, et les cinq capteurs doivent tous fournir des valeurs normales, sans longues périodes à zéro ni valeurs anormales figées.

La fenêtre de visualisation affiche les variations magnétiques aux cinq positions des capteurs : les lignes vertes indiquent les variations XY, les cercles rouges les variations Z, et `No Contact` s'affiche lorsque la variation totale est faible. Cliquez dans la fenêtre ou appuyez sur `B` pour définir une nouvelle ligne de base. Fermez la fenêtre pour arrêter le programme. Fermez les autres logiciels utilisant le port série avant de lancer le visualiseur.

## 7. Acquisition des données CSV

```powershell
mkdir data -Force
python scripts\capture_tactile.py --port COMx --seconds 10 --out data\baseline_live.csv --label baseline
```

Les colonnes sont `time,label,S0_t,S0_x,S0_y,S0_z,…,S4_z`. `time` correspond à l'heure de réception de la trame par le PC.

À la fin, le programme indique le nombre de trames, la fréquence et la durée, puis liste la moyenne initiale, la moyenne finale et l'écart type de chaque axe. Utilisez ces valeurs pour vérifier le bruit au repos et la dérive de la ligne de base.

## 8. Étalonnage et remplacement du matériel

### 8.1 Étalonnage à vide

Retirez tout contact, maintenez l'assemblage immobile et laissez-le préchauffer quelques minutes avant de lancer la commande :

```powershell
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config scripts\eflesh_runtime_config.json --no-suggest
```

`--no-suggest` conserve l'ordre et les signes actuels des canaux et ne met à jour que le port, la ligne de base à vide et les statistiques d'étalonnage. Relancez l'étalonnage à vide après avoir changé le port du PC, laissé la structure atteindre une température stable ou corrigé une dérive de la ligne de base.

### 8.2 Correspondance des canaux et remplacement de la carte

La configuration `scripts/eflesh_runtime_config.json` fournie contient déjà l'ordre des canaux, les signes XYZ et la ligne de base à vide de l'unité assemblée. L'inférence normale et l'inférence spatiale utilisent directement cette configuration.

Si la carte PCB 5X est remplacée, ou si l'orientation de la carte PCB, la polarité des aimants, l'ordre de câblage ou l'ordre des adresses des capteurs changent, vérifiez à nouveau la correspondance des canaux et les directions d'appui. N'utilisez pas directement la configuration d'une ancienne carte pour l'inférence sur une nouvelle carte.

### 8.3 Comparer les données au champ nul de différentes cartes 5X

Pour comparer deux cartes, enregistrez un instantané distinct pour chaque carte et ne modifiez pas la configuration d'exécution active :

```powershell
# Save a snapshot after empty-load calibration
mkdir baselines -Force
Copy-Item scripts\eflesh_runtime_config.json baselines\board_a.json

# Power off, swap boards, power on, and warm up; save the new board to a separate snapshot
python scripts\calibrate_eflesh.py --port COMx --seconds 5 --config baselines\board_b.json --no-suggest

# Compare zero-field data
python scripts\compare_5x_boards.py baselines\board_a.json baselines\board_b.json
```

Le résultat liste les décalages au champ nul, le bruit, la température et la corrélation de chaque capteur. Cet outil compare uniquement des données sans charge et ne détermine pas les directions d'appui. Avant toute inférence sur une nouvelle carte, réétalonnez-la et confirmez la correspondance des directions.

## 9. Réponses normale et spatiale

```powershell
# Run normal and spatial models until Ctrl+C
python scripts\run_characterization.py --port COMx --model both --seconds 0 --every 25 --csv data\live_characterization.csv

# Run for 10 seconds
python scripts\run_characterization.py --port COMx --model both --seconds 10
```

Pour le modèle normal uniquement, remplacez `--model both` par `--model normal`. Pour le modèle spatial uniquement, utilisez `--model spatial`.

Le programme lit 15 axes magnétiques, applique l'ordre et les signes configurés, soustrait la ligne de base à vide et produit une réponse normale unidimensionnelle ou une réponse spatiale tridimensionnelle. Les modèles s'exécutent sur le PC ; la carte de développement acquiert uniquement les signaux magnétiques.

- **Réponse normale** : la valeur augmente pendant un appui et diminue après le relâchement. Elle n'est pas convertie en newtons ou en grammes. Utilisez-la pour la direction de l'appui et la variation relative, et non comme une valeur de force étalonnée.
- **Réponse spatiale** : la sortie est une variation `x/y/z` sur trois axes destinée à l'observation en recherche. Aucune correspondance fiable entre la position et une valeur numérique n'a été établie. Ne l'utilisez ni pour mesurer des dimensions, ni pour un positionnement précis, ni pour une commande en boucle fermée.

Lorsque `--csv` est défini, le fichier de prédiction contient l'horodatage, 15 deltas mis en correspondance, la sortie normale et les valeurs spatiales `x/y/z`.

## 10. Notification de glissement

```powershell
python scripts\run_slip.py --port COMx --seconds 10 --csv data\live_slip.csv
```

Le programme lit 15 axes magnétiques, applique un lissage et une fenêtre temporelle, puis émet une notification de glissement côté PC. Lors d'une alerte, le terminal affiche `SLIP ALARM` et consigne le résultat dans le fichier CSV indiqué.

Utilisation :

- Cette fonction signale une variation rapide de l'état de contact. Elle ne doit pas continuer à alerter lorsque l'objet est immobile ou tenu normalement.
- Des appuis forts, des relâchements rapides ou des impacts peuvent aussi déclencher une alerte. Une alerte signifie qu'une perturbation notable a été détectée ; elle ne prouve pas à elle seule qu'un objet glisse.
- Le programme n'est relié à aucune pince et ne la commande pas. N'utilisez pas directement son alerte pour ouvrir une pince, déclencher un arrêt d'urgence ou piloter un autre actionneur.
- Pour une tâche de préhension donnée, observez le comportement des alertes dans les conditions réelles de vitesse, de force et de matériau de contact avant de décider de l'utiliser.

## 11. Entraînement des modèles (usage développeur)

L'entraînement des modèles n'est pas nécessaire à l'usage quotidien. Pour réentraîner les modèles avec vos propres données, utilisez `characterization/train.py`. Faites d'abord une copie de sauvegarde des poids existants du répertoire `artifacts`.

```powershell
# Run from the eFlesh root; results are written to the dataset's artifacts directory
python characterization\train.py --mode normal --folder characterization\datasets\normal_force\20250401_014340_probe
python characterization\train.py --mode spatial --folder characterization\datasets\spatial_resolution\20250316_155729_probe
python characterization\train.py --mode shear --folder characterization\datasets\shear_force\20250416_200533_probe
```

Le programme d'entraînement lit `states.csv` et `sensor_post_baselines.csv`, puis enregistre `eflesh_<mode>_mlp128.pt`.

- `normal` utilise 15 entrées et produit une réponse normale relative.
- `spatial` utilise 15 entrées et produit une réponse spatiale sur trois axes à des fins de recherche.
- Les données officielles de `shear` utilisent 30 entrées. Une seule carte 5X ne permet pas d'entraîner ni d'exécuter directement le modèle officiel de cisaillement ; deux entrées tactiles ou une structure de modèle modifiée sont nécessaires.

## 12. Ressources amont de recherche et de développement de structures

La démonstration robotique dans `slip_detection/` nécessite un robot Stretch, des caméras, les services AnySkin/reskin, `openteach` et d'autres infrastructures externes. `visuoskin/` est un module distinct de recherche sur les politiques visuotactiles. Sa configuration par défaut nécessite quatre vues de caméra, deux capteurs tactiles à 15 dimensions, des démonstrations xArm et un GPU ; elle ne contient pas de poids de la politique prêts à l'emploi. Ces ressources sont destinées aux développeurs et ne font pas partie de l'utilisation quotidienne.

## 13. Outils Blender de structure (usage développeur)

L'acquisition quotidienne des données, l'inférence et la notification de glissement ne nécessitent pas Blender. Les scripts suivants modifient des structures et contrôlent la géométrie de l'assemblage ; ils nécessitent Blender. `lattice.obj` est un espace réservé pour le nom du fichier OBJ du treillis réel ; `out\...` est un exemple de répertoire de sortie.

```powershell
blender -b -P eFlesh\scripts\make_eflesh_part.py -- --input lattice.obj --outdir out\standard
blender -b -P eFlesh\scripts\make_split_parts.py -- --input lattice.obj --outdir out\split
```

- `make_eflesh_part.py` : crée quatre logements d'aimants, la base et la fente pour carte PCB, puis exporte les fichiers STL et Blend ainsi que les aperçus. `--pouch-z`, `--slot-width` et `--slot-depth` ajustent la structure.
- `make_split_parts.py` : crée le treillis supérieur, le plateau inférieur, l'encoche pour le câble et l'aperçu en coupe.
- `make_so101_pad.py`, `make_so101_jaw.py` et `make_so101_adapter.py` : créent les patins, les mâchoires et les plaques d'adaptation SO-101.
- `render_preview.py` : génère des aperçus à partir d'un modèle structurel existant.
- `check_axes.py`, `check_slot.py` et `check_split.py` : contrôlent l'orientation à l'import, la fente pour carte PCB, le plateau inférieur, l'encoche pour le câble et l'ajustement des pièces en deux parties.

Les scripts produisent des prototypes structurels. Avant l'impression, vérifiez dans le logiciel de découpage les parois fines, les surplombs, les supports, la polarité des aimants et les tolérances d'assemblage de la carte PCB.

## 14. Ressources de microstructure

`microstructure/` contient le flux de travail eFlesh de génération et d'impression des microstructures. `cut-cell.ipynb` et `regular.ipynb` dépendent d'outils C++/CGAL/Eigen compilés sous Linux. Blender ou TinkerCAD est utilisé pour ajouter les logements d'aimants, et OrcaSlicer avec du TPU 95A sert à l'impression. Les téléchargements STL officiels proposés séparément par le projet amont ne font pas partie de cette arborescence de code source et il n'est pas garanti qu'ils correspondent à la structure actuelle du produit eFlesh.

## 15. Problèmes courants

| Symptôme | Vérification et action |
|---|---|
| Aucun port COM | Vérifiez le câble de données et le mode USB. Le Gestionnaire de périphériques Windows doit afficher un périphérique série USB avec `303A:1001`. Utilisez `esptool chip_id` pour une vérification de la puce en lecture seule. |
| Le port existe, mais aucune donnée n'arrive | Vérifiez qu'aucun autre logiciel n'utilise le port et que le micrologiciel de ce projet est bien programmé. Pour l'ESP32-S3, utilisez l'option USB CDC On Boot ou le port UART approprié. |
| La fréquence de trame n'est pas de 100 Hz | Vérifiez que l'ESP32-S3 utilise l'environnement `esp32s3_supermini` et la définition de carte fournie avec le projet. |
| Certains canaux restent à zéro ou tous les canaux semblent anormaux | Coupez l'alimentation et vérifiez le 3,3 V, GND, SDA/SCL, les connecteurs et les connexions des capteurs. |
| Le bruit ou la ligne de base dérive lentement | Laissez chauffer pendant plusieurs minutes, laissez l'assemblage à vide et immobile, puis réétalonnez. Tenez les mains, les objets ferromagnétiques et les outils magnétiques puissants à l'écart pendant l'utilisation. |
| Le sens de la réponse normale ou spatiale paraît incorrect | Vérifiez l'ordre et les signes dans `scripts/eflesh_runtime_config.json`. Confirmez que l'orientation de la carte PCB, la polarité des aimants et l'ordre de câblage n'ont pas changé. |
| La sortie normale est légèrement négative à vide | Le modèle présente un décalage à vide. Réétalonnez lorsque l'assemblage est à vide et stable. La sortie n'est pas une valeur de force étalonnée. |
| La sortie spatiale varie brusquement | L'entrée se situe en dehors de la plage adaptée au modèle spatial. Réduisez la force d'appui. La sortie spatiale est destinée uniquement à l'observation en recherche. |
| La notification de glissement apparaît au repos ou pendant des appuis forts | Au repos, vérifiez d'abord les connexions et la ligne de base. Pendant des appuis forts, l'alerte constitue une notification de perturbation et ne prouve pas un glissement réel. |

## 16. Sécurité et limites

- Raccordez VDD à **3,3 V uniquement**, jamais à 5 V.
- Les aimants N52 sont encapsulés et ne nécessitent aucune alimentation. Ne les démontez pas, ne les chauffez pas et ne les percez pas. Tenez-les à l'écart des enfants, des cartes magnétiques, des implants médicaux et des dispositifs sensibles aux champs magnétiques.
- Les moteurs, les encodeurs magnétiques, les haut-parleurs, les outils magnétiques puissants et les matériaux ferromagnétiques peuvent perturber les relevés.
- La réponse normale n'est pas une valeur étalonnée en newtons ou en grammes. La réponse spatiale ne constitue pas une base pour le positionnement ou la mesure dimensionnelle. Une alerte de glissement seule ne prouve pas un glissement réel et ne doit pas servir de signal de commande d'un actionneur.
- L'inférence embarquée des modèles, les alarmes de glissement embarquées, le transfert de données Wi-Fi/BLE et la commande de pince ne sont pas fournis.

## 17. Index des commandes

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

Ce dépôt est la version d'ingénierie locale d'eFlesh. L'article, le code, la licence et les noms des fichiers de modèles d'origine du projet eFlesh amont restent attribués à leurs sources respectives.

