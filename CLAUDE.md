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

## Visuell identitet og bildebank

Family OS skal oppleves som familiens egen illustrerte historiebok. Alle bilder er illustrasjoner i ett uttrykk: revet papir, synlig fiberstruktur, dempede naturfarger og varme kremtoner. Luna-illustrasjonen (`ill-luna.jpg`) er stilreferansen. Ingen fotografier eller generiske stockbilder.

- Bildebanken ligger i `bildebank.json`. Hver illustrasjon har tagger for personer, aktiviteter, årstid, merkedager, stemning, bruk (helt, kort, side, avatar) og format. Symboler (hus, gran, kalender og så videre) har tema.
- Komponenter og sider velger aldri bilder med fast filnavn når et valg kan gjøres ut fra innhold. Forsiden bruker `illVelg({ personer, tags, bruk, stor })`, som gir poeng for personer, tagger og årstid, straffer motiver som allerede er brukt, og roterer mellom likeverdige motiver per dag.
- Størrelse følger betydning: stor illustrasjon når noe haster, middels for merkedager, liten sidestilt når det er rolig. Symboler brukes som små visuelle ankere i kort og grupper.
- Bildene skal være duse: lav kontrast, dempede farger, enkle flater. Alle illustrasjoner kjøres gjennom samme mykgjøring før de legges i banken, og papirbakgrunnen i bildet får appens bakgrunnsfarge. Bildene vises uten kort, ramme eller skygge, og kantene glir over i siden.
- Personene tegnes uten ansiktstrekk, som hele figurer i en hverdagssituasjon, aldri som nærbilder. Hovedoppslag og personsider viser hele illustrasjonen uten beskjæring. Hver person har et hodeutsnitt (`<id>-t`) som brukes i små runde bilder. Sider uten person (som Huset) bruker en scene satt sammen av symbolene.
- Flater er lyse papirtoner. Mørk brun brukes bare til små ting som knapper, valgt fane og nummer, aldri til store paneler. Sidene har et papirsymbol øverst, ikke strekikoner. Opprydningen ligger i `gen/helhet.py`.
- Bildene skal støtte innholdet, ikke konkurrere med det. Tekst står ved siden av eller under illustrasjonen, ikke oppå ansikter.
- Nye bilder: lag illustrasjonen i samme stil, legg den i bildebanken med tagger, og den tas i bruk automatisk der taggene passer. Store motiver (kvalitet hoy) må være minst 900 piksler.
- Bildene mellomlagres på telefonen (`sw.js`) og lastes med `loading="lazy"` utenfor første skjerm.

## Forsiden

- Forsiden starter med en hilsen (eller dagens tema), dato og vær, uten dekor. Deretter kommer ett hovedkort der illustrasjonen, en revet papirkant, teksten og én tydelig knapp hører sammen. Personillustrasjonene er klippet fri (`gen/frilegg.py`, WebP med gjennomsiktighet), så de kan ligge på alle flater.

Tre faste områder som alltid finnes. Rekkefølgen skifter etter modus (morgen, tema, søndag, kveld), se `docs/FORSIDE.md`:

1. Her og nå: hilsen, dato, vær og ett hovedoppslag.
2. Fokus: tre prioriteringer og opptil ti småting.
3. Livet vårt: helhetsoversikten med alle sidene.

Reglene for hovedoppslaget står i `docs/FORSIDE.md` og i `HJEM_REGLER` i koden.

## Arbeidsmåte

- Hendelser til forsiden og kalenderen ligger i én kilde, `gen/hendelser.json`. Det som legges til i appen, lagres på telefonen (`famLagtTil`) og kan sendes til den andre som en lenke til det er felles database.

- Se på det som finnes før du bygger nytt.
- Små endringer som kan rulles tilbake.
- Test med representative datoer: `?dato=2026-12-24T18:00` og `?hvorfor=1`.
- Kod aldri inn midlertidige familiesituasjoner i faste komponenter. Legg dem i data.
- Private data og bilder skal ut av det åpne repoet når databasen er på plass.
- Ingen kontonumre, KID eller saksnumre i appen.
