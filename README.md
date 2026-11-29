# MinAndel

MinAndel er en modulopbygget mobilapp til danske boligforeninger. Prototypen starter med en rollevælger for beboere samt bestyrelsesmedlemmer/viceværter. Beboere ser moduler målrettet beboere, mens bestyrelsesmedlemmer og viceværter har adgang til hele funktionaliteten, herunder økonomi. Sidemenuen indeholder en månedskalender, dokumentarkiv, kontaktliste, katalog med eksempler på håndværkere, økonomi, booking af fælleshus, fejlmeldinger til viceværten, afstemninger til generalforsamlinger og opslagstavle. Brugere kan vælge, hvilke af de tilgængelige moduler, der skal vises i sidemenuen.

## Kør appen

```powershell
cd INNTproject
npm install
npm start
```

Valg af rolle er kun en UI-prototype og ikke sikker autentifikation. Der findes ingen brugerkonti, adgangskoder eller serverbaseret adgangskontrol. Kalenderen, dokumenterne, kontakterne, håndværkerne, økonomien, opslagstavlen og afstemningerne til generalforsamlinger bruger eksempeldata.

Nye opslag, fejlmeldinger, afstemninger, sidemenuvalg og regnskabsposter gemmes kun i hukommelsen, mens appen er åben, og mistes, når den genstartes. Fejlmeldinger kan indeholde op til tre valgte billeder, men bliver ikke sendt til viceværten.

Tilgængelighed og booking af fælleslokaler er demonstrationer og gemmes ikke eller sendes ikke til en boligforening. Alle funktioner er frit tilgængelige i denne prototype. Når appen udvikles videre, kan der tilføjes autentifikation, permanent datalagring, foreningsspecifikke data, godkendelser, regnskab, digitale afstemninger, levering af fejlmeldinger og bookingtjenester.
