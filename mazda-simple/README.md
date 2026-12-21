# Mazda MX-5 - einfache Lernversion

Diese Website besteht aus drei HTML-Dateien und einer gemeinsamen CSS-Datei.
Ein kleines JavaScript speichert die Farbmodus-Auswahl. PHP, Frameworks und
Build-Werkzeuge werden nicht benötigt. Öffne
`index.html` in der PhpStorm-Browservorschau.

## Seiten und Dateien

- `index.html`: The Icon, Titelbild, drei technische Karten und vier eigene Galeriefotos mit vergrösserter Ansicht und Schliessen-Link (×).
- `my-story.html`: Vorstellung mit Porsche-Foto, persönliche Geschichte, Zukunftswunsch und Impressum.
- `contact.html`: Formular-Demo mit Reset und deaktiviertem Versand.
- `css/style.css`: Gestaltung aller drei Seiten.
- `js/theme.js`: merkt sich die Light-/Dark-Auswahl mit localStorage.
- `img/`: neun lokale Fotos (acht verschiedene Mazda-Fotos und ein persönliches Porsche-Foto).
- `fonts/`: Barlow Regular und Bold sowie die Schriftlizenz.

## Überarbeitung zum Lernen - 22. November 2026

Die vorhandenen Klassen und sichtbaren Inhalte wurden beibehalten. Die
Überarbeitung vereinfacht die Schreibweise, ohne die Gestaltung zu ändern:

- Eine CSS-Deklaration pro Zeile statt vieler zusammengefasster Einzeiler.
- `grid-template-columns: 1fr 1fr 1fr` statt `repeat(3, 1fr)`.
- `top`, `right`, `bottom`, `left` statt der Kurzform `inset` am Titelbildtext.
- Einheitliche HTML-Einrückung und kurze Kommentare zu wichtigen Verbindungen.

Mehr Quelltextzeilen bedeuten hier mehr Übersicht, nicht mehr Layoutkonzepte.
Die Version bleibt nahe am einfachen Museum-Beispiel des Kurses.

## Die wichtigsten Verbindungen

1. `link rel="stylesheet"` lädt `css/style.css`.
2. `.topnav` stellt Logo und direkte Navigationslinks mit Flexbox nebeneinander.
3. `.hero` ist der Bezugspunkt für die absolut positionierte `.hero-text`-Ebene.
4. `.card-grid` erzeugt drei Kartenspalten; `.gallery-grid` hat zwei Galeriespalten.
5. Die Media Query bei höchstens 768px setzt dasselbe Grid auf eine Spalte.
6. `href="#car"` springt zu `id="car"` im gleichen Dokument.
7. `href="my-story.html#impressum"` öffnet die Story-Seite beim Impressum.
8. `label for="email"` bezeichnet das Feld mit `id="email"`.
9. `type="reset"` stellt die anfänglichen leeren Formularwerte wieder her.
10. `body:has(#light-mode:checked)` setzt die sechs Farbvariablen neu,
    wenn die Checkbox im Footer angehakt ist.

Dark ist der Standard, solange noch keine Auswahl gespeichert ist.
`js/theme.js` liest die Checkbox mit `document.querySelector`, stellt ihren Zustand
mit `localStorage.getItem` wieder her und speichert Änderungen über das
`change`-Ereignis mit `localStorage.setItem`. Die gespeicherten Werte sind Text:
`"true"` bedeutet Light mode, `"false"` bedeutet Dark mode. Der Vergleich
`=== "true"` ergibt den Wahrheitswert für `.checked`.
Alle drei Seiten laden dieselbe Datei über `<script src="js/theme.js" defer></script>`.
`defer` führt sie erst aus, nachdem das HTML eingelesen wurde und die Checkbox existiert.
Die Farben selbst werden weiterhin durch CSS und `:checked` festgelegt.

Der Desktop-Hero hat weissen Text auf einem abgedunkelten Foto.
Auf Mobile stehen Titel und Foto untereinander; die Titel verwenden dort die Theme-Farbe.

## Galerie ohne JavaScript

Ein Galerielink wie `href="#photo-headlight"` setzt ein URL-Fragment.
Die passende `.lightbox` mit dieser ID wird durch `.lightbox:target` eingeblendet.
Das × ist ein Link zu `#gallery`; dadurch verschwindet die Bildansicht und die
Galerie ist wieder sichtbar. `position: fixed` legt die Ansicht über die Seite,
`object-fit: contain` zeigt das ganze Foto. Diese einfache CSS-Lösung bietet
keine JavaScript-Funktionen wie Escape zum Schliessen oder eine Fokusfalle.

## Lernhandout und Sicherung

Das ältere deutsche Lernhandout erklärt den damaligen Stand mit farbigem Code,
Zeilennummern, HTML/CSS-Verbindungen und Änderungsfragen. Es liegt im Studies-
Arbeitsordner unter `output/pdf/Mazda_Simple_Code_verstehen.pdf`.
Seitdem wurden Navigation, Fotos, Impressum und Galerie geändert. Das Handout
muss vor dem abschliessenden Lernen mit dem endgültigen Code abgeglichen werden.

Vor dieser Überarbeitung wurde eine vollständige ZIP-Sicherung angelegt:
`outputs/mazda-learning/mazda-simple-before-learning.zip` im Studies-Arbeitsordner.

## Prüfung vom 21. Dezember 2026

- Nu HTML Checker 26.12.17: alle drei HTML-Seiten und CSS ohne Meldungen;
  nach Einbau der Bildansichten Index und CSS nochmals ohne Meldungen geprüft.
- Alle vier Bildansichten mit × geöffnet/geschlossen und Rückkehr zu #gallery geprüft.
- Light mode über alle drei Seiten und Neuladen geprüft; danach Dark mode beim
  Wechsel zurück auf Startseite und My Story geprüft.
- Auf schmaler Ansicht (480 CSS-Pixel) liegt × innerhalb des Bildschirms.
- Das ist noch keine vollständige finale Abnahme, kein Hosting-Test und keine
  umfassende Prüfung auf Barrierefreiheit.

## Frühere Prüfung vom 22. November 2026

- Nu HTML Checker einschliesslich CSS: keine gemeldeten Fehler/Warnungen.
- Alle drei Seiten vor/nach der Überarbeitung bei 1440px und 390px verglichen:
  geprüfte Elementpositionen, Grössen, Farben und Abstände stimmen überein.
- Reset, deaktivierter Senden-Button, Light mode und Impressum-Sprung geprüft.

Kein zusätzlicher separater Jigsaw-CSS-Validatorlauf. Diese Prüfungen ersetzen
keine vollständige Prüfung auf Barrierefreiheit, allen Geräten oder Hosting.

## Noch offen

- Adobe-Stock-Lizenzen und erforderliche Fotografen-Credits anhand der Downloads prüfen.
  Bildherkunft und persönliches Impressum sind inzwischen ergänzt.
- Hosting, öffentliche Abgabelinks und eigene Reflexion überprüfen/ergänzen.
- Zusätzliche Kursthemen, insbesondere JavaScript, separat lernen.

Figma wurde am 18. November auf diese einfache Gestaltung abgestimmt; damals
warteten Änderungen wegen einer Verbindungswarnung auf die Cloud-Synchronisierung.
Dieser Status wurde bei der Code-Überarbeitung nicht erneut überprüft.
