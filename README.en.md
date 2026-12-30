# Andrés’s project portfolio

[Open the live site](https://andres-dlt.github.io/?lang=en) · [Documentación en español](README.md) · [Portfolio](https://andres-dlt.github.io/?lang=en)

Find a working demonstration by problem or technology, then go straight to the implementation. This is also the repository behind Nexo or Nexus.

## Try it

Search for `Yjs Postgres`. Open Tinta without creating an account, then return and switch languages. Reload the page to check the shared search. Try `paraiso` to find a title containing an accented character.

## How it works

The browser filters a curated catalog using both languages, technology keywords and project names. A static list can include external deployments and public demos of private code. Each new entry needs an explicit link and a description in both languages.

## Verify locally

Run `npm test` with Node 22. For a local preview run `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000. Test the language and theme controls with a keyboard.

## Read the source

- [`src/i18n.js`](src/i18n.js)
- [`src/app.js`](src/app.js)
- [`index.html`](index.html)
- [`test/audit.test.mjs`](test/audit.test.mjs)
