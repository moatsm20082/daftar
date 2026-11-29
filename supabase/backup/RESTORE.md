# Restore a Daftar backup

1. GitHub → the private `daftar-backup` repo → Actions → pick a night → download the artifact zip.
2. Decrypt (you need BACKUP_PASS):
   gpg --decrypt daftar-YYYY-MM-DD-public.dump.gpg > public.dump
3. Restore the `public` schema into a fresh database first (never straight over production):
   pg_restore --no-owner --no-privileges -d "$NEW_DB_URL" public.dump
4. Check the data, then copy only what was lost back to production.
