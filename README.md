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
- [ ] Zdjęcia kamienicy: wrzuć pliki do `public/photos/` i wpisz ścieżki w `gallery` w `site.ts`
- [ ] Regulamin (`src/app/regulamin/page.tsx`) i Polityka prywatności (`src/app/polityka-prywatnosci/page.tsx`) do weryfikacji przez prawnika; data obowiązywania w `company.legalEffectiveDate`
- [ ] Docelowa domena w `metadataBase` (`src/app/layout.tsx`), teraz oltim.pl
- [ ] Weryfikacja danych rejestrowych z odpisem KRS (dane wzięte z serwisów agregujących)
- [x] Favicon, ikona Apple i grafika Open Graph generowane z logo (`src/app/icon.png`, `apple-icon.png`, `opengraph-image.png`)

## Deploy

**GitHub Pages (automatycznie):** każdy push na `main` uruchamia workflow `.github/workflows/deploy-pages.yml`, który buduje eksport statyczny i publikuje go pod https://xtdhost.github.io/oltim-www/. Wymaga jednorazowego włączenia w Settings → Pages → Source: **GitHub Actions**.

**Vercel:** zaimportuj repozytorium na vercel.com, zero konfiguracji, pełne funkcje Next.js.


Projekt jest gotowy pod Vercel (zero konfiguracji) lub dowolny hosting Node. Dla hostingu statycznego dodaj `output: "export"` w `next.config.ts`; wtedy komponent `Image` wymaga `images.unoptimized: true`.
