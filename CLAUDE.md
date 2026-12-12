# Familieappen: faste prinsipper for utvikling

Familieappen er familien Johnsen Berges eget system for hverdagen. Den er ikke et generelt produktivitetsverktøy. Håkon og Sunena har begge ADHD, så alt som legger til friksjon, valg eller vedlikehold, er en feil.

## Prinsipper

1. Fast navigasjon, levende innhold. Bunnmenyen ligger fast. Forsiden velger selv overskrift og hvilket område som kommer først.
2. Ett visuelt uttrykk: beige, varmt, rolig. Instrument Serif til titler, Inter til tekst.
3. Familiens egne bilder går foran generiske bilder.
4. Mindre å huske, mindre å administrere.
5. Viktig informasjon skal ikke avhenge av at noen åpner appen (varsler kommer med backend).
6. Inspirasjon skal aldri bli en plikt. Ingen stive sjekklister.
7. Gjenbruk eksisterende komponenter og datastrukturer.
8. Hold presentasjon og familiedata adskilt.
9. Ikke legg til kompleksitet som ikke trengs nå.
10. Respekter personvernet mellom familiemedlemmene.

## Forsiden

Tre faste områder som alltid finnes. Rekkefølgen skifter etter modus (morgen, tema, søndag, kveld), se `docs/FORSIDE.md`:

1. Her og nå: hilsen, dato, vær og ett hovedoppslag.
2. Fokus: tre prioriteringer og opptil ti småting.
3. Livet vårt: helhetsoversikten med alle sidene.

Reglene for hovedoppslaget står i `docs/FORSIDE.md` og i `HJEM_REGLER` i koden.

## Arbeidsmåte

- Se på det som finnes før du bygger nytt.
- Små endringer som kan rulles tilbake.
- Test med representative datoer: `?dato=2026-12-24T18:00` og `?hvorfor=1`.
- Kod aldri inn midlertidige familiesituasjoner i faste komponenter. Legg dem i data.
- Private data og bilder skal ut av det åpne repoet når databasen er på plass.
- Ingen kontonumre, KID eller saksnumre i appen.
