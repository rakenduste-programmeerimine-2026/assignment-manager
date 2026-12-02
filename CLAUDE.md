# CLAUDE.md — assignment-manager

Next.js (App Router) + TypeScript + Tailwind CSS v4. Vt ka README.md, BACKLOG.md, CONTRIBUTING.md.

## Minu roll: ainult FRONTEND

- Teen ainult frontend-issue'sid (`area:frontend`: #1, #8, #9, #10, #11).
- Backend (server actions, autentimine, Supabase kliendid) ja andmebaas (tabelid, migratsioonid, RLS)
  on tiimikaaslase osa. **Ära muuda ega loo faile, mis kuuluvad issue'dele #2–#7**
  (nt `app/actions/`, `lib/queries.ts`, `lib/supabase/`, `supabase/`, middleware).
- Kui frontendile on vaja backendi funktsiooni, kasuta ajutist mocki failis `lib/assignments.ts`.
  Tüübi väljad (`lib/types.ts`) on võetud harust `origin/db/3-assignments-tabel` ja peavad sellega
  identsed olema.

## Git-töövoog (teen ise, kasutajalt iga sammu juures ei küsi)

1. **Haru iga issue jaoks:** `<tüüp>/<nr>-<kirjeldus>`, nt `feat/10-tooede-nimekiri`.
2. **Kust haru teha:**
   - kui eelmine PR ei ole veel `main`-is, tee haru eelmisest harust ja PR-i base on see haru
     (`gh pr create --base <eelmine-haru>`);
   - kui eelmine PR on `main`-i merge'itud, tee haru `main`-ist ja base on `main`
     (vajadusel rebase ja `gh pr edit --base main`).
3. **Commitid:** väikesed loogilised sammud, Conventional Commits, väiketähega, eesti keeles,
   ilma punktita lõpus, nt `feat(ui): lisa uue töö lisamise vorm`.
4. **Kui issue on valmis** ja `npm run build` ning `npm run lint` on vigadeta:
   `git push -u origin <haru>` ja `gh pr create`. Pealkiri commit-stiilis, kirjeldus
   `.github/pull_request_template.md` järgi (Mida tehti / Kuidas testida / Closes #N).
5. **Keelatud:** commit otse `main`-i, PR-ide merge'imine, `--force` push.
   `--force-with-lease` ainult enda harudele pärast rebase'i.
6. **Pärast iga PR-i:** lühike kokkuvõte, PR-i link ja nimekiri käsitsi kontrollimiseks
   (360px ja 1440px, tume teema, ainult klaviatuur). Siis jätka järgmise issue'ga.

## Koodistiil

- Lihtne ja loetav kood, mida üliõpilane suudab ise seletada.
- Värvid ainult `app/globals.css` muutujatest (`bg-surface`, `text-muted`, `text-warning` jne),
  Tailwindi vaikevärvid on välja lülitatud. Kirjasuurused: `text-sm` … `text-2xl`.
- Baaskomponendid: `components/ui/` (`Button`, `Input`, `Card`).
- Kuupäevaloogika ainult failis `lib/date.ts`.
- Ei mingeid gradiente, emoji'sid ega `outline: none`.
- Vastused kasutajale lühidalt ja eesti keeles.
