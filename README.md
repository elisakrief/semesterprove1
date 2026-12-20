# Elisa Kriefs portfolio

Et statisk portfolio bygget i HTML, CSS og JavaScript. Åbn `index.html` gennem PhpStorms lokale server.

## Sider

- `index.html`: Forside, introduktion og projektarkiv.
- `about.html`, `experience.html`, `contact.html`: Profil, erfaring og kontakt.
- `sy-selv.html`, `vaermed.html`, `magasin-flowers.html`: Cases.

Tilføj et nyt projekt ved at lave en ny HTML-side med samme struktur som en eksisterende case og tilføje et faneblad og
panel på forsiden. Opdater også case-navigationen.

## Stil og medier

Globale farver og typografi står i `css/style.css`. Fælles navigation, knapper og footer står i `css/components.css`.
Siderne har egne CSS-filer. Primær rød er `#AB1512`, baggrund er `#FAF8F5`, knap er `#B51C26`. Cal Sans og Inter
indlæses fra Google Fonts i `css/style.css`. De blev kontrolleret som indlæste i Chrome. Lokale fontfiler er endnu
ikke tilføjet, så skrifterne kræver netværksadgang.

De seneste Figma-farver er anvendt særskilt for overskrifter, labels, navigation, projekttekst og links. Den samme
`shared-footer` bruges på alle syv sider, inklusive Kontakt. Telefonen er sammensat af lokale SVG-dele og ringer, når
"Get in touch" holdes under musen på en enhed med hover.

Originale Figma-billeder og SVG'er ligger i `images/`. Billedplaceringer og beskæringer i cases kræver stadig fuld
visuel sammenligning ved desktop og mobil.
Magasin Flowers-filmen ligger lokalt i `videos/magasin-flowers.mp4` (H.264/AAC, 1080 × 1920 px, 36 sekunder).
Den afspilles i casen med browserens videokontroller og bruger `images/flowers-storefront.png` som forsidebillede.
Forsidens retro computer er
`images/b4ca2686efd98692.png`. Forsidens tre projektmapper bruger de kontrollerede Figma-billeder
`images/c631d52ec2d0168d.png`, `images/flowers-storefront.png` og `images/51eeaed130a54692.png`.
Mappens hjørner ligger som originale SVG-filer i `images/folder-corner*.svg`. De opdaterede blå, grønne og gule
hjørner hedder `folder-corner-blue*.svg`, `folder-corner-updated-green*.svg` og
`folder-corner-updated-yellow*.svg`. Forsidens titel skrives tegnvis, og de to tekstbånd kører uafhængigt. Figma
angiver 20 sekunder for det øverste bånd; det nederste bånds 26 sekunder er en vurdering, da præcis timing ikke
fremgik af Figma-data.

Mobilvisningens Magasin Flowers-filmfelt er tomt i den nuværende Figma-ramme. Det er markeret som placeholder i
`index.html`. `images/flowers-film-still.png` er en ensfarvet midlertidig PNG på 162 × 288 px. Erstat filen med det
endelige stillbillede i samme format og størrelse uden kodeændringer. Det originale stillbillede mangler endnu.

Kontaktoplysninger findes i `contact.html` og footer i alle sider. Navigation og footer skal opdateres i de enkelte
HTML-filer, når fælles tekst eller links ændres.

## Før publicering

Bekræft offentligt domæne før canonical URL, sitemap og robots.txt opdateres. Gennemgå alle billeder og de præcise
originale medieplaceringer. Der mangler en fuld Chrome-gennemgang af alle sider og bredder samt
bekræftede lokale Cal Sans- og Inter-filer. Eksterne case-links bruger de destinationsadresser, der findes i Figma.
