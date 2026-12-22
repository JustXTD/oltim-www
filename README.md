# OLTIM – strona spółki

Strona wizytówka spółki „OLTIM” sp. z o.o. sp. k. (Gdańsk): kamienica w centrum Gdańska, obecnie wynajmowana pod hostel, z planem rozbudowy o hotel 4–5★.

Stack: **Next.js 16 (App Router) + Tailwind CSS 4 + TypeScript**. Strona jest w pełni statyczna.

## Uruchomienie

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build produkcyjny
npm start          # serwer produkcyjny
```

## Gdzie co zmienić

| Co | Plik |
|---|---|
| Wszystkie teksty, dane KRS, kontakt, nawigacja | `src/content/site.ts` |
| Kolory marki, fonty | `src/app/globals.css` (sekcja `:root`) |
| Logo | `public/logo.webp` (oryginał), `public/logo-tight.webp` (przycięte, używane na stronie) |
| Sekcje strony | `src/components/*.tsx`, kolejność w `src/app/page.tsx` |

## Do uzupełnienia przed publikacją

- [x] Adres kamienicy: Targ Drzewny 12/14, 80-886 Gdańsk (mapa Google z pinezką + schemat w `MapSketch.tsx`)
- [ ] E-mail i telefon kontaktowy (`company.email`, `company.phone`)
- [ ] Zdjęcia kamienicy – placeholdery w `src/components/Kamienica.tsx`
- [ ] Weryfikacja danych rejestrowych z odpisem KRS (dane wzięte z serwisów agregujących)
- [ ] Favicon (`src/app/favicon.ico`) – podmienić na wersję z logo

## Deploy

Projekt jest gotowy pod Vercel (zero konfiguracji) lub dowolny hosting Node. Dla hostingu statycznego dodaj `output: "export"` w `next.config.ts`; wtedy komponent `Image` wymaga `images.unoptimized: true`.
