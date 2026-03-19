# Budget Tracker

Application web pour gérer ton budget, tes dettes et tes créances.
Synchronisé entre tous tes appareils (téléphone, PC, navigateur).

---

## Guide d'installation pas-à-pas

### Étape 1 : Installer les prérequis

Tu as besoin de **Node.js** (v18+) et **npm** sur ton PC.

```bash
# Vérifie si Node est installé
node --version

# Si ce n'est pas le cas, installe-le :
# - Ubuntu/Debian :
sudo apt update && sudo apt install -y nodejs npm

# - macOS (avec Homebrew) :
brew install node

# - Ou télécharge depuis : https://nodejs.org
```

---

### Étape 2 : Créer le projet Supabase (ta base de données)

1. Va sur **https://supabase.com** et connecte-toi avec GitHub
2. Clique **"New Project"**
3. Remplis :
   - **Name** : `budget-tracker`
   - **Database Password** : choisis un mot de passe (note-le quelque part)
   - **Region** : `West EU (Paris)`
4. Attends 1-2 minutes que ça se crée

#### Créer les tables

5. Dans ton projet Supabase, va dans **SQL Editor** (menu à gauche)
6. Clique **"New Query"**
7. Ouvre le fichier `supabase-setup.sql` qui est dans ce dossier
8. Copie-colle TOUT le contenu dans l'éditeur SQL
9. Clique **"Run"**
10. Tu devrais voir "Success" — les tables sont créées !

#### Récupérer tes clés API

11. Va dans **Settings** > **API** (menu à gauche)
12. Note ces 2 valeurs :
    - **Project URL** : ça ressemble à `https://abcdefgh.supabase.co`
    - **anon public key** : une longue chaîne de caractères

---

### Étape 3 : Configurer l'app

1. Ouvre le fichier `.env.local` à la racine du projet
2. Remplace les valeurs par tes vraies clés :

```
NEXT_PUBLIC_SUPABASE_URL=https://ton-vrai-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=ta-vraie-cle-anon-ici
```

---

### Étape 4 : Lancer l'app

```bash
# 1. Ouvre un terminal dans le dossier du projet
cd budget-tracker

# 2. Installe les dépendances (une seule fois)
npm install

# 3. Lance le serveur de développement
npm run dev
```

4. Ouvre ton navigateur et va sur **http://localhost:3000**
5. Crée un compte avec ton email + mot de passe
6. C'est parti !

---

### Étape 5 : Déployer en ligne (optionnel mais recommandé)

Pour accéder à l'app depuis ton téléphone ou un autre PC :

1. Pousse le code sur GitHub :
```bash
git init
git add .
git commit -m "Budget tracker v1"
# Crée un repo sur github.com, puis :
git remote add origin https://github.com/ton-user/budget-tracker.git
git push -u origin main
```

2. Va sur **https://vercel.com** et connecte-toi avec GitHub
3. Clique **"Import Project"** et sélectionne `budget-tracker`
4. Dans **Environment Variables**, ajoute :
   - `NEXT_PUBLIC_SUPABASE_URL` → ta URL Supabase
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` → ta clé anon
5. Clique **"Deploy"**
6. En 1-2 minutes, ton app est en ligne avec une URL du type :
   `budget-tracker-xxx.vercel.app`

Chaque `git push` redéploiera automatiquement l'app.

---

## Structure du projet

```
budget-tracker/
├── .env.local              ← Tes clés Supabase (NE PAS PARTAGER)
├── supabase-setup.sql      ← Script SQL pour créer les tables
├── package.json            ← Dépendances
├── tailwind.config.ts      ← Config Tailwind CSS
├── src/
│   ├── lib/
│   │   └── supabase.ts     ← Client Supabase + types + catégories
│   ├── components/
│   │   ├── MetricCard.tsx   ← Carte avec un chiffre (solde, total...)
│   │   ├── TransactionForm.tsx ← Formulaire entrée/sortie
│   │   ├── TransactionList.tsx ← Liste des transactions
│   │   ├── DebtForm.tsx     ← Formulaire dette/créance
│   │   ├── DebtList.tsx     ← Liste des dettes/créances
│   │   └── CategoryBar.tsx  ← Barres de répartition par catégorie
│   └── app/
│       ├── globals.css      ← Styles globaux
│       ├── layout.tsx       ← Layout racine
│       ├── page.tsx         ← Redirection auto login/dashboard
│       ├── login/
│       │   └── page.tsx     ← Page de connexion / inscription
│       └── dashboard/
│           ├── layout.tsx   ← Layout avec onglets + déconnexion
│           ├── page.tsx     ← Onglet "Entrées / Sorties"
│           ├── solde/
│           │   └── page.tsx ← Onglet "Solde"
│           └── dettes/
│               └── page.tsx ← Onglet "Dettes & Créances"
```

---

## Les 3 onglets

### Entrées / Sorties
Ajoute tes revenus (salaire, freelance, aides...) et tes dépenses
(loyer, courses, transport...) avec des catégories.

### Solde
Vue synthétique :
- **Solde brut** = Entrées − Sorties
- **Solde net** = Solde brut − Dettes + Créances
- Répartition des dépenses par catégorie

### Dettes & Créances
- Note ce que tu dois et ce qu'on te doit
- Marque comme payé/reçu quand c'est réglé
- Les éléments réglés passent en section "Réglées"

---

## Commandes utiles

```bash
npm run dev      # Lance en mode développement (http://localhost:3000)
npm run build    # Compile pour la production
npm run start    # Lance la version compilée
npm run lint     # Vérifie le code
```

---

## FAQ

**Q : Mes données sont-elles sécurisées ?**
Oui. Chaque utilisateur ne voit que ses propres données grâce au Row Level Security de Supabase.

**Q : C'est payant ?**
Non. Supabase (gratuit jusqu'à 50 000 lignes), Vercel (gratuit pour projets perso), et Next.js (open source) sont tous gratuits.

**Q : Je peux modifier les catégories ?**
Oui, édite le fichier `src/lib/supabase.ts` et modifie les tableaux `INCOME_CATEGORIES` et `EXPENSE_CATEGORIES`.

**Q : Comment ajouter une catégorie ?**
Ajoute simplement une string dans le tableau correspondant dans `src/lib/supabase.ts`.

---

Fait avec Next.js + Supabase + Tailwind CSS
