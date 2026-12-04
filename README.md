# Oferta wynajmu – ul. Chmielna 27/31, Warszawa

Statyczna strona z ofertą wynajmu mieszkania, gotowa do publikacji na GitHub Pages.

## Struktura

- `index.html` – treść strony (hero, galeria, opis, mapa, warunki najmu)
- `css/style.css` – style
- `js/photos.js` – lista zdjęć w galerii
- `js/main.js` – logika galerii/lightboksu oraz mapy (MapLibre GL JS + kafelki OpenFreeMap, bez klucza API)
- `assets/photos/full/` – zdjęcia w rozdzielczości do podglądu (max 1920px)
- `assets/photos/thumb/` – miniaturki do galerii (480x480)
- `images/` – oryginalne zdjęcia (6000x4000), **nie są publikowane** (w `.gitignore`), zostają tylko lokalnie
- `info.md` – źródłowy opis oferty

## Jak opublikować na GitHub Pages

1. Zainicjuj repozytorium w tym folderze (jeśli jeszcze nie istnieje):
   ```bash
   git init
   git add .
   git commit -m "Oferta wynajmu – Chmielna 27/31"
   ```
2. Utwórz nowe, puste repozytorium na GitHub (bez README/licencji), np. `chmielna-wynajem`.
3. Podepnij zdalne repo i wypchnij kod:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<twoj-login>/chmielna-wynajem.git
   git push -u origin main
   ```
4. Na GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   wybierz branch `main` i folder `/ (root)`, zapisz.
5. Po chwili strona będzie dostępna pod adresem:
   `https://<twoj-login>.github.io/chmielna-wynajem/`

Ten link możesz wysyłać osobom zainteresowanym najmem.

## Aktualizacja treści

- Zmiany w opisie wprowadzaj w `index.html` (sekcja `#opis` i `#warunki`).
- Aby dodać/usunąć zdjęcia:
  1. Wrzuć nowe oryginały do `images/`.
  2. Wygeneruj wersje zoptymalizowane (wymaga ImageMagick: `magick`/`convert`):
     ```bash
     cd images
     for f in *.jpg; do
       magick "$f" -auto-orient -strip -resize "1920x1920>" -quality 82 "../assets/photos/full/${f%.jpg}.jpg"
       magick "$f" -auto-orient -strip -resize "480x480^" -gravity center -extent 480x480 -quality 78 "../assets/photos/thumb/${f%.jpg}.jpg"
     done
     ```
  3. Dopisz/usuń nazwy plików w `js/photos.js`.
