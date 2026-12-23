# media-db

**Version 001.2**

A catalogue for a private collection of films and discs, in a single, self-contained HTML file (`Collezione.html`). It replaces two Microsoft Access databases, `Film.mdb` and `Dischi.mdb`: it reads them directly in the browser, imports everything, and from then on keeps the data in plain text files in a folder of your choice. The interface is in Italian. No server, no installation, no build step.

**Live:** https://droogia.github.io/media-db/

**Try it without data:** https://droogia.github.io/media-db/Collezione.html#prova opens a few sample cards; nothing is saved.

![The collection as a shelf of spines](scaffale.png)

![A film card](scheda.png)

*The titles and names in the screenshots are invented. This repository contains the program only, no collection data.*

## Contents

- [Features](#features)
- [Getting started](#getting-started)
- [Keyboard](#keyboard)
- [The original databases](#the-original-databases)
- [How Access objects map to the program](#how-access-objects-map-to-the-program)
- [Archive file format](#archive-file-format)
- [Software architecture](#software-architecture)
- [Checks](#checks)
- [Online completion](#online-completion)
- [Covers](#covers)
- [Files](#files)
- [Changelog](#changelog)

## Features

- **Import from Access**: reads the original `.mdb` files, which are never modified
- **Search** (*Ricerca*): words in any field, or field by field, "contains" or "starts with", with the Access wildcards `*` and `?`; accents and capitals are ignored
- **Three views**: sortable table with selectable columns (*Tabella*), a shelf of coloured spines (*Scaffale*), or a wall of covers (*Copertine*)
- **Cards** (*Schede*): fast keyboard entry, names completed while typing, warning when the title is already in the collection, duplicate a card for another edition
- **Lists** (*Elenchi*): directors, actors, countries, formats and so on; rename everywhere, merge duplicates, delete unused entries
- **Checks** (*Controlli*): finds probable errors and missing fields, fixes the simple ones in one go, exports a report
- **Online completion** (*Completa da internet*): Wikidata for films, MusicBrainz for discs
- **Covers**: shown in the card without saving them, or saved in the folder; found one at a time or all together in the background
- **Readable capitals** (*Maiuscole leggibili*): shows `CITTA' DI CARTA, LA` as `Città di Carta, La` on screen and in print, without touching the stored text
- **Bulk edit**, **undo** (up to 200 steps per session), **print** with preview, **Excel export**
- **Automatic saving** with one backup copy per day of use

## Getting started

1. Put `Film.mdb` and `Dischi.mdb` in a folder, for example `Documents\Collezione`. (Chrome does not let a page use Documents, Desktop or Downloads themselves, only a folder inside them.)
2. Open the live page, or a downloaded copy of `Collezione.html`, with Chrome or Edge.
3. Click *Scegli la cartella*, choose the folder and allow access.

The data are imported and saved in the same folder. The next time, *Apri la collezione* reopens it. To move to another computer, copy the folder.

After the import, changes made in Access are not picked up: *Archivio* > *Rileggi da Access* replaces the whole archive.

Firefox and Safari cannot write to a folder: there the files are opened by hand and changes are saved by downloading them.

## Keyboard

| Key | Action |
|---|---|
| Alt+N | New card |
| Enter | Next field |
| Ctrl+Enter | Save, and start another card if it was a new one (inside *Note*: new line) |
| Ctrl+S | Save |
| Page Up / Page Down | Previous / next card |
| F4 or Alt+↓ | Open the list of a field |
| Esc | Undo the field, then the whole card |
| Ctrl+Z | Undo the last operation (outside text fields) |

## The original databases

Both files are in Jet 4 format (Access 2000), converted from an earlier Access version. Each one has a main table and a set of lookup tables. Every lookup table has the same shape: an AutoNumber primary key `ID_x` and one text field.

Text lengths are in characters. No field is marked as required.

### Film.mdb

```mermaid
erDiagram
    Regia ||--o{ FILM : ID_REGIA
    Distribuzione ||--o{ FILM : ID_DISTRIBUZIONE
    Nazione ||--o{ FILM : ID_NAZIONE
    Genere ||--o{ FILM : ID_GENERE
    Sistema ||--o{ FILM : ID_SISTEMA
    Video ||--o{ FILM : ID_VIDEO
    Audio ||--o{ FILM : ID_AUDIO
    Fonte ||--o{ FILM : ID_FONTE
    Attori }o..o{ FILM : "by name, no relationship"
```

**`FILM`** (primary key `ID_FILM`, index on `TITOLO`)

| Field | Type | Content |
|---|---|---|
| `ID_FILM` | AutoNumber | Card code |
| `TITOLO` | Text 90 | Title, article at the end (`FARO, IL`), followed by the languages of the edition: `(v.o.)` original version, `(v.I)` Italian, `(v.F)`, `(v.E)`, ... |
| `ANNO` | Text 50 | Year. It is **text**, so it can also hold `.` or typing errors |
| `ID_REGIA` | Long | → `Regia` |
| `ATTORE 1` ... `ATTORE 5` | Text 40 | Actors, stored **as text** and not as IDs |
| `DURATA` | Text 6 | Running time in minutes, with an apostrophe: `95'` |
| `TITOLO ORIGINALE` | Text 70 | Original title, article at the end |
| `SOGGETTO` | Text 40 | Story by, or the source work (`da ...`) |
| `SCENEGGIATURA` | Text 50 | Screenplay |
| `MUSICA` | Text 40 | Music |
| `FOTOGRAFIA` | Text 40 | Cinematography |
| `ID_DISTRIBUZIONE` | Long | → `Distribuzione` |
| `ID_NAZIONE` | Long | → `Nazione` |
| `ID_GENERE` | Long | → `Genere` |
| `NOTE` | Memo | Colour or black and white, edition notes |
| `ID_SISTEMA` | Long | → `Sistema` |
| `NUMERO` | Text 12 | Number of the physical item, with a prefix for the format (`D.12`, `B.12`, ...) |
| `QUALITA'` | Text 8 | Quality, mostly from 2 to 5 |
| `ID_VIDEO` | Long | → `Video` |
| `ID_AUDIO` | Long | → `Audio` |
| `ID_FONTE` | Long | → `Fonte` |
| `DATA` | Date/Time | Date of the card (no time part is used) |
| `ABBINATO A` | Text 50 | Other films on the same tape or disc; `-` for none |
| `COLLOCAZIONE 1` | Text 20 | Shelf section: genre, authors, actors |
| `COLLOCAZIONE 2` | Text 25 | Place inside the section: a name, or the year as `- (1965)` |

**Lookup tables**

| Table | Key | Text field | Content |
|---|---|---|---|
| `Regia` | `ID_REGIA` | `REGIA` (50, unique) | Directors |
| `Attori` | `ID_ATTORE` | `ATTORE` (40, unique) | Actors |
| `Distribuzione` | `ID_DISTRIBUZIONE` | `DISTRIBUZIONE` (30) | Distributors and studios |
| `Nazione` | `ID_NAZIONE` | `NAZIONE` (30) | Countries; co-productions are entries of their own (`ITALIA-FRANCIA`) |
| `Genere` | `ID_GENERE` | `GENERE` (30) | Genres |
| `Sistema` | `ID_SISTEMA` | `SISTEMA` (20) | Medium: Beta, VHS, Laserdisc, DVD, Blu-ray, 4K, with region |
| `Video` | `ID_VIDEO` | `VIDEO` (25) | Picture format |
| `Audio` | `ID_AUDIO` | `AUDIO` (31) | Sound format |
| `Fonte` | `ID_FONTE` | `FONTE` (25) | Publisher of the edition, or TV channel |

Eight enforced relationships link `FILM` to its lookup tables, without cascading updates or deletes. `Attori` has no relationship: it only feeds the drop-down lists of the five actor fields, so renaming an actor there does not change the films.

A further table, `Errori di incollamento` (29 memo fields, `Campo0` to `Campo28`), was generated by Access after a failed paste. It is not imported.

### Dischi.mdb

```mermaid
erDiagram
    Nomi ||--o{ DISCHI : ID_NOME
    Supporto ||--o{ DISCHI : ID_SUPPORTO
    Categoria ||--o{ DISCHI : ID_CATEGORIA
    Collocazione ||--o{ DISCHI : ID_COLLOCAZIONE
```

**`DISCHI`** (primary key `ID_DISCO`, index on `TITOLO`)

| Field | Type | Content |
|---|---|---|
| `ID_DISCO` | AutoNumber | Card code |
| `ID_NOME` | Long | → `Nomi` |
| `TITOLO` | Text 70 | Title |
| `ANNO` | Integer | Year (a **number** here, unlike in `FILM`) |
| `ID_SUPPORTO` | Long | → `Supporto` |
| `ETICHETTA` | Text 20 | Record label, free text |
| `ID_CATEGORIA` | Long | → `Categoria` |
| `GENERE` | Text 25 | Genre, free text |
| `ID_COLLOCAZIONE` | Long | → `Collocazione` |

**Lookup tables**

| Table | Key | Text field | Content |
|---|---|---|---|
| `Nomi` | `ID_NOME` | `NOME` (50, unique) | Artists and composers, surname first; performers of classical works in brackets |
| `Supporto` | `ID_SUPPORTO` | `SUPPORTO` (18) | Medium with number of discs and colour: `CD (2)`, `L.P.`, `MC` |
| `Categoria` | `ID_CATEGORIA` | `CATEGORIA` (20) | Category |
| `Collocazione` | `ID_COLLOCAZIONE` | `COLLOCAZIONE` (20) | Shelf section |

Four enforced relationships, without cascading updates or deletes.

### Conventions in the data

- Text is in capitals, except for codes such as `(v.o.)`, names such as `McQUEEN` and some edition notes.
- Accents on capitals are written as an apostrophe: `CITTA'`, `E'`.
- `.` means "unknown" or "not entered", and is a real entry in several lookup tables. `-` means "none".

## How Access objects map to the program

| Access object | In the program |
|---|---|
| Form `Autoexec` (main menu), opened by the macro of the same name | Top bar |
| Forms `FILM`, `DISCHI` | *Schede*. New films start with the same `.` defaults as the original form |
| Read-only title repeated in the `FILM` form header | Card header |
| Lookup forms (`Regia`, `Attori`, `Nomi`, ...) and the macros that opened them on a new record and went back | *Elenchi*. Unknown names can also be added while saving a card |
| Form `RICERCA` with query `Riepilogo generale` | *Ricerca*, films: same nine criteria, actor searched in all five fields |
| Form `RISULTATO RICERCA` (form or datasheet) | Table, shelf, and cards limited to the results |
| Query `Ricerca` of `Dischi.mdb`, which asked for name, title and category | *Ricerca*, discs, extended to all fields |
| Queries `solo CD`, `solo LP` | Search on *Supporto* |
| `Query di aggiornamento`, a one-off update query | *Modifica in blocco* |
| Reports `Lista Cinema`, `Lista Video` | Prints *Lista film*, *Lista video* |
| Reports `Report Scheda`, `Report scheda istantaneo` | Print *Schede complete*, button *Stampa scheda* |
| Reports `Lista Dischi`, narrow, medium and wide spacing | The three *Lista dischi* prints |
| Report title asked at every print | Title box in the print preview |

The only VBA code in the two files is an empty click handler in the `FILM` form.

Behaviour that differs on purpose:

- The Access film search left out films with an empty value in some of the searched fields. Here they are always found.
- Renaming an actor updates the films too.
- The length limits of the text fields no longer apply.

## Archive file format

One UTF-8 JSON file per archive, `Film-archivio.json` and `Dischi-archivio.json`, with one entry per line so that it can be read and repaired by hand:

```
{"formato":"collezione","versione":1,"archivio":"dischi","salvato":"2026-12-23T21:58:00.356Z",
"prossimi":{"DISCHI":4,"Nomi":3,"Supporto":3,"Categoria":2,"Collocazione":2},
"ignorati":["doppi|2"],
"elenchi":{
"Nomi":[
[1,"ORCHESTRA DEL FARO"],
[2,"TRIO MONTELUCE"]
],
...
},
"righe":[
{"ID_DISCO":1,"ID_NOME":1,"TITOLO":"VALZER PER LAMPIONI","ANNO":1970,"ID_SUPPORTO":1,...},
...
]}
```

| Key | Content |
|---|---|
| `formato`, `versione` | File type and format version |
| `archivio` | `film` or `dischi` |
| `salvato` | Time of the last save (UTC) |
| `prossimi` | Next ID for the main table and for each lookup table; IDs are never reused |
| `ignorati` | Warnings marked *Va bene così*, as rule and ID joined by a vertical bar |
| `elenchi` | Lookup tables, as `[id, text]` pairs |
| `righe` | Records, with the original Access field names and IDs. Empty fields are left out; dates are `YYYY-MM-DD` |

## Software architecture

Everything is in `Collezione.html`: styles, a compacted Access reader, and the program itself in plain JavaScript, without frameworks. The program code is readable and can be edited directly in the file.

```mermaid
flowchart TD
    MDB[("Film.mdb, Dischi.mdb<br>(read only)")] -->|mdb-reader| IMP[Import]
    JSON[("*-archivio.json")] <-->|File System Access API| STO[Storage]
    STO --> BAK[("Copie di sicurezza/<br>daily copies")]
    IMP --> MEM["In-memory data<br>Map id → record"]
    STO <--> MEM
    NET["Wikidata, MusicBrainz"] --> COMP[Online completion]
    ART["Wikipedia, Cover Art Archive"] --> COV[Covers]
    COV <--> IMG[("Copertine/<br>image files")]
    COV --> VIEWS
    COMP --> CARD[Cards]
    CARD --> TX["modifica()<br>change + undo log"]
    LIST[Lists] --> TX
    CHECK[Checks] --> TX
    BULK[Bulk edit] --> TX
    TX --> MEM
    TX -->|autosave| STO
    MEM --> VIEWS[Table, shelf, print, Excel]
```

The script is divided into numbered sections:

| Section | Content |
|---|---|
| 1. *Struttura dei due archivi* | `SCHEMI`, the description of both archives: fields, types, lookup tables, form groups, search criteria, table columns, prints. Every view is generated from it |
| 2. *Attrezzi generali* | DOM helper `el()`, text normalisation, dates, dialogs, messages |
| 3. *Dati in memoria* | `db`, `valore()`, sorting, and `modifica()` / `annulla()` |
| 4. *Importazione da Access e formato del file* | `leggiAccess()`, `inTesto()`, `daTesto()` |
| 5. *Cartella, salvataggio automatico, copie di sicurezza* | Folder access, autosave, backups, conflict detection |
| 6. *Barra e navigazione* | Top bar and switching between views |
| 7. *Tabella* | Table that draws only the visible rows |
| 8. *Ricerca* | Criteria, matching, bulk edit |
| 9. *Caselle con proposte* | Completion boxes, modelled on Access combo boxes |
| 10. *Scheda* | Card editing, validation, saving |
| 11. *Elenchi* | Lookup table maintenance |
| 12. *Stampe* | Print layouts and preview |
| 13. *File Excel* | `.xlsx` writer without libraries |
| 14. *Maiuscole leggibili* | `leggibile()`, display only |
| 15. *Custodie, icone e scaffale* | Drawn cases and sleeves, shelf view |
| 16. *Controlli* | Check rules |
| 17. *Completamento da internet* | Wikidata and MusicBrainz clients |
| 18. *Copertine* | Cover search, storage, card controls, background job, gallery view, sample page |
| 19. *Avvio* | Startup |

### Data model

`db.film` and `db.dischi` have the same shape: `righe` (Map from ID to record), `elenchi` (one Map from ID to text for each lookup table), `prossimi` and `ignorati`. The original field names and IDs are kept, so an archive can always be compared with the Access file it came from.

Field types in `SCHEMI`:

| Type | Meaning |
|---|---|
| `testo` | Free text |
| `suggerito` | Free text, with suggestions from the values already used |
| `elenco` | Entry of a lookup table, stored as its ID |
| `nomi` | Text taken from a lookup table, stored as text (actors) |
| `numero`, `data`, `note` | Number, date, multi-line text |

### Changes and undo

Every change goes through `modifica(description, work)`, which records the previous value of whatever it writes. The same log drives undo and marks the archive to be saved. As in Access, a modified card is saved when moving to something else.

### Storage

- The folder is opened with the File System Access API; its handle is kept in IndexedDB, so the browser only has to confirm the permission.
- Saving starts 0.7 seconds after a change and rewrites the whole archive. The browser writes to a temporary file and then swaps it in, so an interrupted save leaves the previous version intact.
- Before the first save of the day, the existing file is copied to `Copie di sicurezza`. The last 60 copies of each archive are kept.
- If the file was changed by another window in the meantime, the program asks before overwriting it.
- A damaged archive is reported and never overwritten.
- `localStorage` only holds display settings: text size, columns, view, capitals.

### Privacy

The collection stays on the computer, also when the program is opened from the live page. The only network requests are those of *Completa da internet* and of the cover search, which send the title and, for discs, the artist.

### The Access reader

[mdb-reader](https://github.com/andipaetzold/mdb-reader) 4.0.0, bundled with esbuild. To rebuild it, install `mdb-reader`, `esbuild`, `buffer`, `process`, `events`, `stream-browserify`, `string_decoder` and `util` with npm, then create two files:

```js
// lib.js
import {Buffer} from 'buffer'; import process from 'process/browser';
globalThis.Buffer ??= Buffer; globalThis.process ??= process;

// lib2.js
import './lib.js'; import MDBReader from 'mdb-reader';
globalThis.MDBReader = MDBReader;
```

```
npx esbuild lib2.js --bundle --minify --format=iife --platform=browser --charset=utf8 --alias:stream=stream-browserify --define:global=globalThis --legal-comments=none --outfile=mdb.min.js
```

The result goes in the first `<script>` of `Collezione.html`. Licences are in `THIRD-PARTY.txt`.

## Checks

| Group | Films | Discs |
|---|---|---|
| *Errori quasi certi* (almost certain) | Same value in year and running time\*; stray character in the year\*; impossible year, running time or date; missing apostrophe in the running time\*; repeated actors or gaps; actor not in the list; unbalanced brackets; extra spaces\* | Impossible year; unbalanced brackets; extra spaces\* |
| *Da guardare* (to look at) | Year different from the one in `COLLOCAZIONE 2`; same film with different years; same number on films that are not paired | Possible duplicates |
| *Campi mancanti* (missing) | Sixteen fields; year that can be recovered from `COLLOCAZIONE 2`\* | Seven fields |
| *Copertine* (covers) | Results of the background search: to be chosen, not found | The same |
| *Elenchi* (lists) | Entries that are equal or differ by one letter | The same |

\* can be corrected for all the cards at once.

*Va bene così* hides a warning for good. The rules are in `regole()`.

## Online completion

| | Films | Discs |
|---|---|---|
| Source | [Wikidata](https://www.wikidata.org/) (CC0) | [MusicBrainz](https://musicbrainz.org/) |
| Fields | Year, director, actors, running time, original title, story, screenplay, music, cinematography, distributor, country, genre | Year, label |
| Limits | None in the program | One request per second |

Candidates are ranked by title, year and director (or by medium, year and label). The chosen one is compared with the card, and only fields that are empty or clearly wrong are ticked in advance. Values are converted to the conventions of the archive: capitals, accents as apostrophes, article at the end, existing entries of the lists where they match. No key or registration is needed.

## Covers

| | Films | Discs |
|---|---|---|
| Source | Lead image of the [Wikipedia](https://www.wikipedia.org/) page (English, then Italian) linked to the Wikidata entry | [Cover Art Archive](https://coverartarchive.org/), for the edition or, failing that, the album |
| Size | Up to 330 pixels wide | 250 pixels |

- **In a card**, *Mostra la copertina* finds the cover and only shows it. *Salva la copertina* keeps it, *Un'altra* moves to the next candidate, *Dal computer* or dragging a file onto the picture uses an image of your own (reduced to 700 pixels). With *Mostra sempre*, the cover is looked for every time a card is opened, still without saving it.
- **All together**: *Cerca le copertine mancanti*, in the *Copertine* view, works in the background, can be stopped, and resumes where it left off. When a site is busy it waits and tries again. It saves a cover only when title and year or director match (artist and title for discs). The uncertain ones are listed in *Controlli*.
- *Completa da internet* also offers the cover of the chosen result.

Saved covers are ordinary files in the data folder, named after the card code:

```
Copertine/
  Film/145.jpg
  Dischi/7.jpg
  ricerca.json      cards already searched, with the outcome
```

They are not part of the archive files, of the daily backups or of undo.

## Files

| File | Purpose |
|---|---|
| `Collezione.html` | The program (HTML, CSS and JavaScript in one file) |
| `index.html` | Helper that redirects to `Collezione.html`, so the GitHub Pages root URL works |
| `THIRD-PARTY.txt` | Licences of the bundled Access reader and its dependencies |
| `scaffale.png`, `scheda.png` | Screenshots used in this README |
| `.gitignore` | Keeps databases, archives and backups out of the repository |

## Changelog

- **v001.2**: covers: shown in the card, saved in the folder, searched in the background; *Copertine* view; sample page
- **v001.1**: checks with report and automatic corrections; online completion; readable capitals; shelf view, card header with drawn case, colours by format
- **v001.0**: first version: import from Access, search, cards, lists, prints, Excel export, automatic saving and backups
