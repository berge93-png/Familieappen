# Bildebanken

`bildebank.json` er eneste kilde for illustrasjoner og symboler. Byggeskriptet kopierer filene og setter inn motoren i sidene.

## Felt

- `id`: kort navn, for eksempel `oss-to`.
- `type`: `illustrasjon` eller `symbol`.
- `personer`: hakon, sunena, fabian, ellie, luna.
- `aktiviteter`, `merkedager`, `stemning`: frie tagger, for eksempel date, jobb, tur, jul, bursdag, romantikk, ro.
- `sesong`: vinter, var, sommer, host eller alle.
- `bruk`: helt (stort hovedoppslag), kort, side (toppen av en personside), avatar.
- `format`: bred, kvadrat eller portrett. `kvalitet`: hoy (minst 900 piksler) eller lav.
- `fokus`: hvor motivet sitter, som `50% 35%`.
- Symboler har `tema`, for eksempel huset, jul, fokus, reise.

## Slik velges motiv

Forsiden spør med kontekst: hvem det gjelder, hva det handler om og hvor stort bildet skal være. Hvert motiv får poeng: 4 per person som stemmer, 5 ekstra når personene stemmer helt, 3 per tagg og 1 for riktig årstid. Motiver som allerede er brukt på siden, trekkes ned. Mellom likeverdige motiver roteres det per dag, så samme bilde ikke står der hver dag.

## Legge til et bilde

1. Lag illustrasjonen i samme stil som Luna-bildet.
2. Legg til en oppføring i `bildebank.json` med tagger.
3. Bygg på nytt. Ingen sider eller komponenter må endres.
