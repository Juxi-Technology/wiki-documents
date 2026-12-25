---
title: "Étape 13 : Utiliser les outils Blender de structure et les ressources officielles de microstructure"
description: "Comprendre les scripts pour les pièces standard, les pièces en deux parties, les composants SO-101, les aperçus et les contrôles géométriques, ainsi que les ressources de microstructure amont."
---

# Étape 13 : Utiliser les outils Blender de structure et les ressources officielles de microstructure

> **Objectif** : Comprendre les scripts pour les pièces standard, les pièces en deux parties, les composants SO-101, les aperçus et les contrôles géométriques, ainsi que les ressources de microstructure amont.
>
> **Avant de commencer** : Terminer l'étape 01. La recherche sur les structures nécessite Blender et les modèles d'entrée correspondants.
>
> **État final** : Sélectionner le script de structure et l'outil de contrôle appropriés, et savoir que des vérifications dans le logiciel de découpage sont nécessaires avant la fabrication.

[Retour au sommaire des tutoriels](README.md)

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

## Vérifications de fin d'étape

- [ ] Vous avez confirmé que l'usage quotidien du flux de données et l'inférence ne nécessitent pas Blender
- [ ] Les scripts de structure peuvent être choisis en fonction de leurs entrées et de leurs sorties
- [ ] Vous avez compris que ces géométries sont des prototypes structurels qui nécessitent encore une vérification avant l'impression

## Étape suivante

- Tutoriel suivant : [Étape 14 : Dépannage et référence des commandes](14_troubleshooting_reference.md)
- Tutoriel précédent : [Étape 12 : Comprendre l'entraînement au glissement en amont et le code de recherche VisuoSkin](12_upstream_research.md)
