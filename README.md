# DU Maths & Oncologie — Remise à niveau

Supports du cours de remise à niveau en mathématiques (DU Maths & Oncologie, 2026–2027).

## Séance 2 — Régression et matrices

- **Diapositives** : [slides/02_regression_matrices.html](slides/02_regression_matrices.html) —
  en ligne sur <https://ypradat.github.io/du_maths_onco_remise_a_niveau/slides/02_regression_matrices.html>
- **Notebook de pratique (étudiant)** : [pratique_regression_matrices_eleve.ipynb](pratique_regression_matrices_eleve.ipynb)
- **Corrigé du notebook** : [corrige_regression_matrices.html](corrige_regression_matrices.html) (version rendue,
  sorties incluses) · [pratique_regression_matrices.ipynb](pratique_regression_matrices.ipynb) (version exécutable)

[![Ouvrir dans Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ypradat/du_maths_onco_remise_a_niveau/blob/main/pratique_regression_matrices_eleve.ipynb)

## Utiliser le notebook

**Sur Google Colab (recommandé)** — un compte Google suffit, rien à installer :

1. cliquer sur le badge *Ouvrir dans Colab* ci-dessus ;
2. exécuter la cellule « Préparation » (§1.1) : elle télécharge les deux fichiers de données (~10 Mo)
   si besoin, et ne fait rien s'ils sont déjà présents ;
3. `Fichier ▸ Enregistrer une copie dans Drive` pour conserver ses réponses — la copie ouverte depuis GitHub
   n'est pas enregistrée dans le dépôt ;
4. si la session expire, relancer la cellule « Préparation ».

**En local** — cloner le dépôt, copier les deux fichiers de `data/` à côté du notebook (ou lancer Jupyter
depuis `data/`), puis ouvrir le notebook. Il faut `numpy`, `pandas`, `matplotlib` et `scikit-learn` ; les
sorties enregistrées du corrigé ont été produites avec pandas 2.3.3 et scikit-learn 1.7.2.

## Données

`data/tcga_luad_lusc_clinical.tsv` et `data/tcga_luad_lusc_expression.tsv` : 933 tumeurs pulmonaires du
*The Cancer Genome Atlas* (LUAD et LUSC), expression de 641 gènes et variables cliniques. Données ouvertes.

Le corrigé n'est pas exécutable en ligne : seule la version rendue (sorties déjà calculées) est destinée à la
lecture ; la version `.ipynb` se lance en local comme le notebook étudiant.
