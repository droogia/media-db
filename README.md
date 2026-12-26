# media-db

**Version 001.6**

A catalogue for a private collection of films, discs, coins and pens, plus the archive of a closed shop with its invoices and an address labeller, in a single, self-contained HTML file (`Collezione.html`). It replaces seven Microsoft Access databases, `Film.mdb`, `Dischi.mdb`, `Monete.mdb`, `Penne.mdb`, `negozio.mdb`, `Fatture.mdb` and `posta_convertito.mdb`: it reads them directly in the browser, imports everything, and from then on keeps the data in plain text files in a folder of your choice. The interface is in Italian. No server, no installation, no build step.

**Live:** https://droogia.github.io/media-db/

**Try it without data:** https://droogia.github.io/media-db/Collezione.html#prova opens a few sample cards; nothing is saved.

![The collection as a shelf of spines](scaffale.png)

![A film card](scheda.png)

![The stock of the shop](negozio.png)

![An invoice](fattura.png)

![The choice of the look](stili.png)

![On the phone](telefono.png)

*The titles and names in the screenshots are invented. This repository contains the program only, no collection data.*

## Contents

- [Features](#features)
- [Getting started](#getting-started)
- [On the phone](#on-the-phone)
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
- **One tab for each archive**, with its own fields, views, prints and checks
- **Several views**: sortable table with selectable columns (*Tabella*), a shelf of coloured spines (*Scaffale*), a wall of covers (*Copertine*), a tray of coins (*Vassoio*), a showcase of pens and boxes (*Vetrina*)
- **Cards** (*Schede*): fast keyboard entry, names completed while typing, warning when the title is already in the collection, duplicate a card for another edition
- **Lists** (*Elenchi*): directors, actors, countries, formats and so on; rename everywhere, merge duplicates, delete unused entries
- **Checks** (*Controlli*): finds probable errors and missing fields, fixes the simple ones in one go, exports a report
- **Online completion** (*Completa da internet*): Wikidata for films, MusicBrainz for discs
- **Covers**: shown in the card without saving them, or saved in the folder; found one at a time or all together in the background
- **Coins and pens**: photographs from the computer, totals by country, event, year, metal or box (*Riepilogo*)
- **Shop**: stock movements inside each article, purchases and sales, value of the stock at any year, sales by year and month, search across all the sections
- **Invoices** (*Fatture*): lines with VAT included, recap by VAT code, automatic number, printed invoice and register, totals by year and customer
- **Post** (*Posta*): a list of addresses, typed or taken from the other archives, printed as envelope labels, return receipt labels and a postal list
- **Phone version**, for browsing only: search, filters, covers, records. It works offline from a copy of the data prepared on the PC
- **Fifteen looks** (*Stile*, in the top bar), from the sober default to starship consoles, op art, patchwork, comics, 8 bit, casino lights and a 1997 home page. The choice is remembered by the browser; data, functions and prints do not change
- **Readable capitals** (*Maiuscole leggibili*): shows `CITTA' DI CARTA, LA` as `Città di Carta, La` on screen and in print, without touching the stored text
- **Bulk edit**, **undo** (up to 200 steps per session), **print** with preview, **Excel export**
- **Automatic saving** with one backup copy per day of use

## Getting started

1. Put the `.mdb` files (all or some of them) in a folder, for example `Documents\Collezione`. (Chrome does not let a page use Documents, Desktop or Downloads themselves, only a folder inside them.)
2. Open the live page, or a downloaded copy of `Collezione.html`, with Chrome or Edge.
3. Click *Scegli la cartella*, choose the folder and allow access.

The data are imported and saved in the same folder. The next time, *Apri la collezione* reopens it. To move to another computer, copy the folder.

A database that is kept elsewhere, or found later, can be added with *Archivio* > *Importa da Access*, which accepts files from any folder. After the import, changes made in Access are not picked up: the same command replaces the whole archive, after asking.

Firefox and Safari cannot write to a folder: there the files are opened by hand and changes are saved by downloading them.

## On the phone

On a small touch screen the same address opens a different, read-only interface. The PC version never uses it.

1. On the PC: *Archivio*, then *Prepara per il telefono*. Choose the archives and save `Collezione-telefono.dat` where the phone can read it, for example in iCloud Drive. Shop, invoices and post are off by default, because they hold other people's data. The file is **not encrypted**.
2. On the phone: open the page, add it to the Home screen (on iPhone: Share, *Add to Home Screen*), and open it from the new icon.
3. *Carica i dati*, and pick the file. The archives (`.json`) and the Access databases (`.mdb`) are accepted too.

To update the phone, repeat step 1 and use *Menu*, *Aggiorna i dati*. A file prepared on the PC replaces everything; a single `.json` or `.mdb` replaces only its own archive. A damaged file changes nothing.

On iPhone the data loaded in Safari and in the Home screen app are separate, and Safari can delete its own after some days without visits: load them in the app.

Android follows the same steps on purpose, without using its folder access, so that a test on Android also covers the iPhone. Adding `#telefono` to the address shows this interface on a PC, `#prova-telefono` with sample data.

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

All the files are in Jet 4 format (Access 2000), converted from earlier Access versions. `Film.mdb`, `Dischi.mdb` and `Monete.mdb` have a main table and lookup tables; every lookup table has the same shape, an AutoNumber primary key `ID_x` and one text field. `Penne.mdb` has two independent tables, `negozio.mdb` is a small stock management system, `Fatture.mdb` holds its invoices and `posta_convertito.mdb` is a tool for printing labels.

Text lengths are in characters. In `Film.mdb` and `Dischi.mdb` no field is marked as required.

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

### Monete.mdb

```mermaid
erDiagram
    Nazione ||--o{ MONETE : ID_NAZIONE
```

**`MONETE`** (sport coins)

| Field | Type | Content |
|---|---|---|
| `ID_MONETA` | AutoNumber | Card code |
| `ID_NAZIONE` | Long, required | → `Nazione` |
| `ANNO` | Integer | Year on the coin |
| `AVVENIMENTO` | Text 50 | Event, usually with its year; the coin can be a few years older |
| `FIGURA` | Text 20 | Subject |
| `METALLO` | Text 5 | Chemical symbol: `AG`, `NI`, `CU`, `AL` |
| `VALORE` | Text 20 | Face value and currency |
| `COSTO` | Currency | Price paid, in **Italian lire** |

**`Nazione`**: `ID_NAZIONE`, `NAZIONE` (Text 50, required).

### Penne.mdb

Two tables with no relationship between them.

**`PENNE`** (single pens)

| Field | Type | Content |
|---|---|---|
| `ID_PENNA` | AutoNumber | Card code |
| `TIPO` | Text 255 | Maker, model and details, in one free text |
| `MARCA` | Double | -1 if the pen carries a maker's name, otherwise 0 |
| `RECLAME` | Double | -1 if it is an advertising pen, otherwise 0. The form did not accept both |

**`RACCOGLITORI`** (boxes and cases, one row each)

| Field | Type | Content |
|---|---|---|
| `SCATOLA` | Text 50 | Kind or material of the content; the same text can be repeated on many boxes. Names starting with `-` are sets and cases |
| `PENNE`, `MATITE`, `TAGLIACARTE`, `SIGILLI`, `TEMPERINI`, `RIGHELLI` | Double | Number of pens, pencils, paper knives, seals, sharpeners, rulers |

This table has **no key**. The program numbers the rows in file order and adds `ID_RACCOGLITORE`.

### negozio.mdb

The names of the relationships below are those used by forms and queries: the file declares only one, not enforced and between the wrong fields, so there are movements that point to deleted articles.

```mermaid
erDiagram
    Fornitori ||--o{ Video : Fornitore_video
    Fornitori ||--o{ Soundtracks : Fornitore_ost
    Fornitori ||--o{ Libri : Fornitore_book
    Fornitori ||--o{ Varie : Fornitore_varie
    Ricerca ||--o{ Video : Ricerca_video
    Ricerca ||--o{ Soundtracks : Ricerca_ost
    Ricerca ||--o{ Libri : Ricerca_book
    Ricerca ||--o{ Varie : Ricerca_varie
    Video ||--o{ Magazzino_Video : video
    Soundtracks ||--o{ Magazzino_ost : OST
    Libri ||--o{ Magazzino_book : book
    Varie ||--o{ Magazzino_varie : varie
    Clienti
```

**Articles**: `Video`, `Soundtracks`, `Libri`, `Varie`. Almost every field name ends with the suffix of the table: `_video`, `_ost`, `_book`, `_varie`.

| Table | Key | Own fields |
|---|---|---|
| `Video` | `ID_video` | `Titolo`, `Regia`, `Attori`, `Formato`, `Caratteristiche`, `Etichetta`, `Numero Catalogo` |
| `Soundtracks` | `ID_ost` | `Nome`, `Cognome`, `Titolo`, `Titolo italiano`, `Formato`, `Etichetta`, `Numero Catalogo` |
| `Libri` | `ID_book` | `Nome`, `Cognome`, `Titolo`, `Tipo`, `Casa Editrice`, `ISBN` |
| `Varie` | `ID_varie` | `Genere oggetto`, `Oggetto`, `Caratteristiche` |

Common to all four:

| Field | Type | Content |
|---|---|---|
| `Fornitore` | Double | → `Fornitori` |
| `Copie ordinate` (`Pezzi ordinati` in `Varie`) | Double | Despite the name, a hand-kept copy of the pieces **in stock** |
| `Data ultimo ordine` | Date/Time | Last order |
| `Copie vendute` (`Pezzi venduti`) | Double | Never used, always 0. Not imported |
| `Note` | Text 250 | Notes, often list prices |
| `Ricerca` | Double | → `Ricerca` |

**Stock movements**: `Magazzino_Video`, `Magazzino_ost`, `Magazzino_book`, `Magazzino_varie`, with the same shape (`x` is the suffix). A row is a purchase, updated when its pieces are sold; the pieces left are `N_x_A - N_x_V`.

| Field | Type | Content | In the archive file |
|---|---|---|---|
| `ID_M_x` | AutoNumber | Key | `id` |
| `x` | Double | → article | (the movement is inside the article) |
| `Data_A`, `Data_V` | Date/Time | Purchase and (last) sale | `a`, `v` |
| `N_x_A`, `N_x_V` | Double | Pieces purchased and sold | `na`, `nv` |
| `Costo_x` | Double | Unit cost in euro. Amounts in lire were converted by an update query | `c` |
| `Costo$_x` | Double | Unit cost in US dollars | `d` |
| `Prezzo` | Double | Unit selling price in euro | `p` |
| `ANNO` | Double | Stock year; it can differ from the year of `Data_A` | `y` |

**Registers**

| Table | Key | Fields |
|---|---|---|
| `Clienti` | `ID_Cliente` | `Nome_Cliente`, `Cognome_Cliente`, `Via`, `CAP`, `Città`, `Note` (memo), `Circolari` (-1 / 0: wants the newsletter), `Telefono`, `E_mail` |
| `Fornitori` | `ID_Fornitore` | `Fornitore`, `Via`, `CAP`, `Città`, `Stato`, `Telefono`, `Fax`, `E-mail`, `HTTP` (all with suffix `_Fornitore`), `Genere`, `Note_Fornitore` (memo) |
| `Ricerca` | `ID` | `Ricerca` (Text 250): topics such as a genre, an actor or a series, one for each article |

`Errori di incollamento`, left by a failed paste, is not imported.

### Fatture.mdb

No relationship is declared; these are the ones used by forms and queries.

```mermaid
erDiagram
    Anagrafica ||--o{ Fatture : ID_cliente
    Fatture ||--o{ Articoli : Fattura
    IVA ||--o{ Articoli : IVA
```

| Table | Field | Type | Content |
|---|---|---|---|
| `Fatture` | `ID_Fattura` | AutoNumber | Card code |
| | `Data` | Date/Time | Date |
| | `Numero` | Double | Invoice number; it restarts every year |
| | `ID_cliente` | Double | → `Anagrafica` |
| | `Sconto` | Double | Discount in euro, stored as a **negative** amount |
| `Articoli` | `ID_Articolo` | AutoNumber | Line code |
| | `Descrizione` | Text 250 | Description |
| | `Quantità` | Double | Quantity |
| | `Prezzo_unitario` | Double | Unit price in euro, **VAT included** |
| | `IVA` | Double | → `IVA.Codice` |
| | `Fattura` | Double | → `Fatture` |
| `IVA` | `Codice` | Double | VAT code |
| | `Aliq` | Double | Rate, in percent |
| | `Descr`, `Art` | Text 50 | Reason of the exemption and article of the law, for the codes at 0% |
| `Anagrafica` | `ID_Anagrafica` | AutoNumber | Card code |
| | `Genere` | Text 50 | Form of address: `Egr. Sig.`, `Gent. Sig.ra`, `Spett.le` |
| | `Cliente`, `Via`, `CAP`, `Città`, `Prov` | Text | Name and address |
| | `CF`, `PI` | Text 50 | Tax code, VAT number |

The amounts are not stored. For each VAT code of an invoice:

- total = sum of `Quantità` × `Prezzo_unitario`
- taxable amount = total / (1 + rate), rounded to cents
- tax = taxable amount × rate, rounded to cents

The amount to pay is the total of the invoice plus the (negative) discount. The program uses the same formulas and the same rounding.

### posta_convertito.mdb

One table, `CLIENTI`, with no key: `tit` (form of address, Text 50), `socio` (name, Text 255), `via` (Text 255), `CAP` (Text 50), `CITTA'` (Text 255), `PROV` (Text 255). It is a work list and not an archive: the addresses of a mailing were typed, printed, and then deleted by a macro, so an empty file is normal. The program adds `ID_DESTINATARIO`.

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
| `Monete.mdb`: forms `MONETE`, `Nazione`, query `Ricerca`, report `Lista Monete` with the total cost | *Schede*, *Elenchi*, *Ricerca*, print *Lista monete* |
| `Penne.mdb`: forms `PENNE`, `RACCOGLITORI`, reports for makers, advertising pens and boxes | The two sections of the tab *Penne*, and their prints, with totals by box |
| `negozio.mdb`: forms `Video`, `Soundtracks`, `Book`, `Varie` with the stock subform | Article cards with the panel *Magazzino* |
| Forms `Ricerca ...` with "all" or "in stock" | *Ricerca* with *Solo in magazzino* |
| `Novità` (arrived since a date) | *Novità: arrivati dal*, in *Ricerca* |
| `Ricerca magazzino` (one topic in all the sections) | *Ricerca generale*, also by free words |
| `Magazzino parametri`, `LIFO ...` forms and reports | *Magazzino* |
| Forms `Clienti`, `Fornitori`, `Ricerca` | Sections *Clienti*, *Fornitori*, *Argomenti* |
| `Fatture.mdb`: form `Fatture` with the subforms of lines and VAT recap | Invoice cards with the lines and the recap |
| Report of the invoice, with the letterhead of the shop | *Stampa la fattura*. The letterhead is typed once and is kept only in the archive file |
| Queries that converted lire to euro | Not needed: the amounts are already in euro |
| `posta_convertito.mdb`: envelope labels (105 × 37 mm, two per row), A.R. labels (70 × 25 mm, three per row), postal list | *Etichette per buste*, *Etichette A.R.*, *Distinta postale*. The size can be changed, and labels already used on a sheet can be skipped |
| Macro `INDIRIZZO`, which filled in Turin and its province from the postcode | The same, when the postcode is typed |
| Macro `ELIMINAZIONE`, which emptied the table | *Svuota l'elenco*, with undo |
| `Circolari` (newsletter to customers), price update queries | Not carried over: the shop is closed |

The only VBA code in the film and disc files is an empty click handler in the `FILM` form.

Behaviour that differs on purpose:

- The Access film search left out films with an empty value in some of the searched fields. Here they are always found.
- Renaming an actor updates the films too.
- The length limits of the text fields no longer apply.
- *Vendite* (sales by year and month, best sellers) did not exist in Access.
- When a purchase or a sale is recorded, `Copie ordinate` follows the stock, if it matched before.

The value of the stock follows the Access queries: for each article and stock year, the pieces left at the average unit cost of the purchases of that year. The original queries grouped identical rows before averaging, so their total differs very slightly (about 0.01%); the program uses the exact weighted average.

## Archive file format

One UTF-8 JSON file per section, with one entry per line: `Film-`, `Dischi-`, `Monete-`, `Penne-`, `Raccoglitori-archivio.json`, and for the shop `Negozio-video-`, `-colonne-sonore-`, `-libri-`, `-varie-`, `-clienti-`, `-fornitori-`, `-argomenti-archivio.json`; then `Fatture-`, `Fatture-clienti-`, `Fatture-iva-` and `Posta-archivio.json`. They can be read and repaired by hand:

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
| `archivio` | Name of the section: `film`, `dischi`, `monete`, `penne`, `raccoglitori`, `video`, `ost`, `libri`, `varie`, `clienti`, `fornitori`, `argomenti`, `fatture`, `intestatari`, `aliquote`, `posta` |
| `salvato` | Time of the last save (UTC) |
| `prossimi` | Next ID for the main table and for each lookup table; IDs are never reused |
| `ignorati` | Warnings marked *Va bene così*, as rule and ID joined by a vertical bar |
| `elenchi` | Lookup tables, as `[id, text]` pairs |
| `sciolti` | Shop and invoices: movements, or invoice lines, whose article or invoice no longer exists, with the lost code in `rif`. They are kept, but not counted |
| `intestazione` | Invoices only: letterhead to print |
| `righe` | Records, with the original Access field names and IDs. Empty fields are left out; dates are `YYYY-MM-DD`. Shop articles keep their movements in `MOV`, invoices their lines in `RIGHE` |

## Software architecture

Everything is in `Collezione.html`: styles, a compacted Access reader, and the program itself in plain JavaScript, without frameworks. The program code is readable and can be edited directly in the file.

```mermaid
flowchart TD
    MDB[("Access databases<br>(read only)")] -->|mdb-reader| IMP[Import]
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
    MOV[Stock movements] --> TX
    TX --> MEM
    TX -->|autosave| STO
    MEM --> VIEWS[Table, shelf, summaries, print, Excel]
```

The script is divided into numbered sections:

| Section | Content |
|---|---|
| 1. *Struttura degli archivi* | `SCHEMI`, the description of every section, and `TAB`, the tabs that group them: fields, types, lookup tables, form groups, search criteria, table columns, prints. Every view is generated from it |
| 2. *Attrezzi generali* | DOM helper `el()`, text normalisation, dates, dialogs, messages |
| 3. *Dati in memoria* | `db`, `valore()`, sorting, and `modifica()` / `annulla()` |
| 4. *Importazione da Access e formato del file* | `leggiAccess()`, `inTesto()`, `daTesto()` |
| 5. *Cartella, salvataggio automatico, copie di sicurezza* | Folder access, autosave, backups, conflict detection |
| 6. *Barra e navigazione* | Tabs, sections, switching between views, import of single databases |
| 7. *Tabella* | Table that draws only the visible rows |
| 8. *Ricerca* | Criteria, matching, bulk edit |
| 9. *Caselle con proposte* | Completion boxes, modelled on Access combo boxes |
| 10. *Scheda* | Card editing, validation, saving |
| 11. *Elenchi* | Lookup table maintenance |
| 12. *Stampe* | Print layouts and preview |
| 13. *File Excel* | `.xlsx` writer without libraries |
| 14. *Maiuscole leggibili* | `leggibile()`, display only |
| 15. *Custodie, icone e scaffale* | Drawn cases, sleeves, coins, pens and boxes; shelf view |
| 16. *Controlli* | Check rules |
| 17. *Completamento da internet* | Wikidata and MusicBrainz clients |
| 18. *Copertine* | Cover search, storage, card controls, background job, gallery view, sample page |
| 19. *Monete, penne e negozio* | Stock panel, linked articles, *Ricerca generale*, *Magazzino*, *Vendite*, *Riepilogo*, checks of the new archives |
| 20. *Fatture e posta* | Invoice lines and totals, letterhead, invoice and label prints, choice of addresses, checks |
| 21. *Telefono* | File for the phone, local copy, read-only interface for small touch screens |
| 22. *Avvio* | Startup |

The looks are pure CSS. Every colour, border, font and background is a variable; `[data-pelle]` holds the default values and `[data-pelle=name]` those of each look, followed by its few own rules. All the decorations are original drawings, inline SVG or gradients: no logos, characters, external images or fonts. Paper (`.carta`) resets the variables, so prints are always the same. The list with names and descriptions is `PELLI`, in section 6 of the code.

### Data model

All the sections (`db.film`, `db.monete`, `db.video`, ...) have the same shape: `righe` (Map from ID to record), `elenchi` (one Map from ID to text for each lookup table), `prossimi` and `ignorati`. The original field names and IDs are kept, so an archive can always be compared with the Access file it came from.

Field types in `SCHEMI`:

| Type | Meaning |
|---|---|
| `testo` | Free text |
| `suggerito` | Free text, with suggestions from the values already used |
| `elenco` | Entry of a lookup table, stored as its ID |
| `nomi` | Text taken from a lookup table, stored as text (actors) |
| `numero`, `data`, `note` | Number, date, multi-line text |
| `soldi`, `sino` | Amount; yes or no, stored as -1 / 0 |
| `legame` | Link to a card of another section (supplier, topic), stored as its ID |
| `calc` | Calculated and not stored: pieces in stock, price, cost in euro, invoice totals |

Fields listed in `liberi` are free text, but *Elenchi* also treats them as lists, so that a value can be renamed or merged everywhere.

### Changes and undo

Every change goes through `modifica(description, work)`, which records the previous value of whatever it writes. The same log drives undo and marks the archive to be saved. As in Access, a modified card is saved when moving to something else.

### Storage

- The folder is opened with the File System Access API; its handle is kept in IndexedDB, so the browser only has to confirm the permission.
- Saving starts 0.7 seconds after a change and rewrites the whole archive. The browser writes to a temporary file and then swaps it in, so an interrupted save leaves the previous version intact.
- Before the first save of the day, the existing file is copied to `Copie di sicurezza`. The last 60 copies of each archive are kept (10 for the shop, whose files are larger).
- If the file was changed by another window in the meantime, the program asks before overwriting it.
- A damaged archive is reported and never overwritten.
- `localStorage` only holds display settings: text size, columns, view, capitals.

### Phone file and local copy

`Collezione-telefono.dat` holds the text `COLLEZIONE1` and a line feed, ten digits with the length of the index, the index in JSON (`salvato`, `archivi`: name and size, `cop`: archive, record and size), then the archives in the format above and the covers as JPEG thumbnails of up to 320 pixels.

The phone keeps the data in IndexedDB as text and bytes, never as `Blob`: WebKit can refuse to store them. Each cover is a separate record, read when it is shown. New covers are written next to the old ones, which are deleted only at the end. `sw.js` is registered only on phones and keeps a copy of the page for offline use; with a connection the latest version is always used.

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

| Archive | Its own checks |
|---|---|
| Coins | Year far from the event, unusual metal, possible duplicates, missing fields, similar events, subjects and values |
| Pens and boxes | Neither or both of maker and advertising, possible duplicates, empty boxes, similar box names |
| Shop articles | More sold than purchased; impossible dates; sold before the purchase or without a date; cost over twice the price; stock without a cost; `Copie ordinate` different from the stock\*; similar labels, directors, publishers |
| Invoices | Repeated or skipped numbers, dates out of order, invoices without lines, unknown VAT codes, wrong check digit in the VAT number |
| Post | Repeated addresses, postcodes that are not five digits, missing fields |
| Registers | Customers without a surname or with the same telephone; suppliers and topics never used |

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

Coins, pens and boxes have no online search: their pictures come from the computer.

Saved pictures are ordinary files in the data folder, named after the card code:

```
Copertine/
  Film/145.jpg
  Dischi/7.jpg
  Monete/12.jpg     also Penne/ and Raccoglitori/
  ricerca.json      cards already searched, with the outcome
```

They are not part of the archive files, of the daily backups or of undo.

## Files

| File | Purpose |
|---|---|
| `Collezione.html` | The program (HTML, CSS and JavaScript in one file) |
| `sw.js`, `collezione.webmanifest`, `icona-*.png` | Phone only: offline copy, name and icon of the installed app |
| `index.html` | Helper that redirects to `Collezione.html`, so the GitHub Pages root URL works |
| `THIRD-PARTY.txt` | Licences of the bundled Access reader and its dependencies |
| `scaffale.png`, `scheda.png`, `negozio.png`, `fattura.png`, `stili.png`, `telefono.png` | Screenshots used in this README |
| `.gitignore` | Keeps databases, archives and backups out of the repository |

## Changelog

- **v001.6**: read-only phone version for iPhone and Android, installable and offline; file for the phone prepared on the PC
- **v001.5**: invoice and post archives, with invoice, label and postal list prints; two more looks
- **v001.4**: thirteen selectable looks
- **v001.3**: coins, pens and shop archives, each with its own tab; stock movements, stock value, sales; photographs; import of single databases from any folder
- **v001.2**: covers: shown in the card, saved in the folder, searched in the background; *Copertine* view; sample page
- **v001.1**: checks with report and automatic corrections; online completion; readable capitals; shelf view, card header with drawn case, colours by format
- **v001.0**: first version: import from Access, search, cards, lists, prints, Excel export, automatic saving and backups
