# Voyage - APK Android de test (Capacitor)

Ce dossier ne modifie pas l'appli : il copie le dossier `v1/` dans une coque Android.
Aucun compte payant n'est nécessaire pour ce test.

## Obtenir l'APK (depuis un PC, sans installer Android Studio)

1. Sur GitHub : onglet **Actions** > **APK Android de test (Voyage)** > **Run workflow**.
2. Attendre la fin (quelques minutes), ouvrir l'exécution, télécharger l'artefact **voyage-apk-test** (un zip contenant `app-debug.apk`).
3. Envoyer `app-debug.apk` sur le téléphone Android (câble, Drive, e-mail).
4. Sur le téléphone : ouvrir le fichier et autoriser l'installation depuis cette source.

## À savoir

- Les données de l'APK sont séparées de celles de l'appli installée depuis le navigateur. Pour les déplacer : Réglages > Sauvegarde et restauration (exporter puis restaurer), ou la synchronisation.
- C'est un APK de test (signé avec la clé de debug). Pour Google Play il faudra un compte développeur (25 $ une fois) et une version signée.
- Google prépare une vérification des développeurs pour les applis installées hors boutique : l'installation d'un APK peut demander des étapes en plus selon le pays et la version d'Android.
- Rien ici ne concerne l'iPhone : il faudrait le compte Apple Developer (99 $ par an) et une compilation sur un Mac loué dans le cloud.
- Première exécution non testée : si la construction échoue, le journal de l'exécution indique l'étape à corriger.
