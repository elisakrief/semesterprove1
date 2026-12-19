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
Siderne har egne CSS-filer. Primær rød er `#AB1512`, baggrund er `#FAF8F5`, knap er `#B51C26`. Figma bruger Cal Sans og
Inter. Lokale fontfiler mangler; systemfonte bruges indtil licenserede filer lægges i `fonts/` og tilknyttes i CSS.

Originale Figma-billeder og SVG'er ligger i `images/`. De originale Figma-billeder er hentet lokalt, men
billedplaceringer og beskæringer i cases kræver stadig fuld visuel sammenligning ved desktop og mobil. Enkelte
Figma-illustrationer (bl.a. telefonen) er endnu ikke sammensat i HTML. Forsidens retro computer er
`images/b4ca2686efd98692.png`.

Kontaktoplysninger findes i `contact.html` og footer i alle sider. Navigation og footer skal opdateres i de enkelte
HTML-filer, når fælles tekst eller links ændres.

## Før publicering

Bekræft offentligt domæne før canonical URL, sitemap og robots.txt opdateres. Gennemgå alle billeder, de præcise
originale medieplaceringer og eventuelle filmfiler. Der mangler en fuld Chrome-gennemgang af alle sider og bredder samt
bekræftede lokale Cal Sans- og Inter-filer. Eksterne case-links bruger de destinationsadresser, der findes i Figma.
