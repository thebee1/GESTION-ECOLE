# Groupe Scolaire Les Étoiles

## Fichiers du projet

Les deux sites sont autonomes et restent à la racine du projet :

- `index.html` : site public, espace élève et espace professeur.
- `gestion.html` : portail de gestion.
- Les images `.jpg` sont également à la racine.
- `supabase.sql` : schéma de base de données et règles de sécurité.

Chaque site contient son propre HTML, CSS et JavaScript. Il n’y a plus de dossier `assets`, ni de fichiers CSS/JS séparés.

## Héberger sur GitHub Pages

Pour avoir **deux liens différents** avec un fichier nommé `index.html` sur chacun, crée deux dépôts GitHub distincts. Un même dépôt ne peut pas avoir deux fichiers `index.html` à sa racine.

1. **Dépôt du site public :** ajoute `index.html` et les quatre images `.jpg`.
2. **Dépôt Gestion :** copie `gestion.html` dans ce dépôt et renomme cette copie `index.html`. Ajoute également les quatre images `.jpg`.
3. Dans chacun des dépôts, ouvre **Settings → Pages**, choisis la branche `main` et le dossier `/ (root)`, puis enregistre.
4. Chaque dépôt aura sa propre adresse Pages, par exemple `https://TON-PSEUDO.github.io/site-public/` et `https://TON-PSEUDO.github.io/gestion/`.

Avant de publier Gestion, modifie `PUBLIC_SITE_URL` dans le script de `gestion.html` pour y mettre l’adresse Pages réelle du site public. Ainsi, les boutons « Site public » renverront vers le bon dépôt. La valeur par défaut `index.html` sert uniquement lorsque les deux pages sont ouvertes côte à côte en local ou hébergées dans le même dépôt.

Tu gardes les deux fichiers source à la racine de ton projet local ; le renommage en `index.html` se fait seulement dans le dépôt Gestion. Comme ces deux sites auront des adresses différentes, leur `localStorage` ne sera pas partagé : les données de démonstration ne se synchroniseront pas entre eux. Il faudra les connecter à Supabase pour partager les données.

## Préparer Supabase

1. Crée ton projet Supabase.
2. Dans **SQL Editor**, exécute `supabase.sql`.
3. Dans **Authentication → Users**, crée les utilisateurs. Copie l’UUID de chaque utilisateur et crée son profil avec le rôle correspondant, par exemple :

```sql
insert into public.profiles (id, full_name, role)
values ('UUID_DE_L_UTILISATEUR', 'Nom du membre', 'direction');
```

Rôles disponibles : `direction`, `secretariat`, `enseignant`, `pedagogie`, `comptabilite`, `surveillance`, `infirmier`, `bibliotheque`, `transport` et `logistique`.

Pour autoriser un professeur à saisir des notes, ajoute ses affectations :

```sql
insert into public.teacher_assignments (teacher_id, class_id, subject_id)
values ('UUID_DU_PROFESSEUR', ID_CLASSE, ID_MATIERE);
```

Les élèves doivent avoir un utilisateur Supabase associé dans `students.auth_user_id` pour accéder à leurs propres notes.

## Sécurité et état actuel

Le schéma sépare les données scolaires en tables et active la sécurité RLS : les enseignants sont limités à leurs affectations, un élève à ses informations, et les données financières aux rôles autorisés.

**Important :** le schéma SQL est préparé, mais les pages HTML utilisent encore leur stockage local de démonstration. Exécuter le SQL ne connecte pas automatiquement les formulaires à Supabase et n’importe pas les données déjà enregistrées dans le navigateur. La connexion des pages nécessitera l’URL du projet, la clé publique `anon`/`publishable`, puis l’intégration du client Supabase et de l’authentification. Ne mets jamais la clé `service_role` dans un fichier HTML ou sur GitHub.

Le dépôt GitHub et le projet Supabase ne sont pas créés ou modifiés par ce projet : tu gardes la maîtrise des deux comptes.
