# Homepage 2.0

Portfolio Tomasza Jądera zbudowane w Angularze. Strona łączy klasyczne portfolio fullstack developera z blogiem technicznym, zapowiedzią darmowego kursu AI oraz integracjami opartymi o automatyzacje i wyszukiwanie semantyczne.

Live: [https://tomaszjader.com/](https://tomaszjader.com/)

Repozytorium: [tomaszjader/homepage-2.0](https://github.com/tomaszjader/homepage-2.0)

## Co jest na stronie

- Strona główna z sekcjami: o mnie, umiejętności, projekty, po godzinach i kontakt.
- Nawigacja z linkami do sekcji strony, bloga i podstrony kursu.
- Lista projektów ładowana z `src/assets/projects.json`.
- Formularz kontaktowy z walidacją i wysyłką przez webhook.
- Stopka z adresem email oraz linkami do GitHuba, LinkedIna i Instagrama.
- Widget asystenta AI podłączony do endpointu `https://search.tomaszjader.com/agent`.
- Wsparcie języków PL/EN przez `@ngx-translate/core`.

## Blog

Blog działa jako osobna część aplikacji:

- `/blog` - lista wpisów.
- `/blog/:slug` - pojedynczy wpis.
- Lokalne wyszukiwanie po tytule.
- Filtrowanie wpisów po tagach.
- Opcjonalne wyszukiwanie semantyczne AI przez backend wyszukiwarki.
- Metadane SEO ustawiane dla listy bloga i pojedynczych wpisów.

Treści wpisów są trzymane w `src/app/services/blog.service.ts`.

## Kurs

Podstrona `/kurs` zapowiada darmowy kurs o budowaniu rozwiązań AI.

Tematy kursu:

- Agenci AI.
- RAG w praktyce.
- Tools i function calling.
- MCP.
- Integracje LLM z API, bazami danych, plikami i automatyzacjami.

Kurs jest darmowy, a lekcje będą publikowane tydzień po tygodniu.

## Technologie

- Angular 19.
- TypeScript.
- SCSS.
- Angular Router.
- Reactive Forms i FormsModule.
- `@ngx-translate/core`.
- RxJS.
- Netlify.

## Struktura

Najważniejsze miejsca w projekcie:

- `src/app/app.routes.ts` - routing aplikacji.
- `src/app/home` - układ strony głównej.
- `src/app/navbar-section` - nawigacja i przełącznik języka.
- `src/app/blog-list` - lista wpisów blogowych.
- `src/app/blog-post` - pojedynczy wpis.
- `src/app/course-page` - strona kursu.
- `src/app/chat-widget` - asystent AI.
- `src/app/footer-section` - kontakt, formularz i social links.
- `src/assets/i18n` - tłumaczenia PL/EN.
- `src/assets/projects.json` - dane projektów.
- `generate-sitemap.js` - generator mapy strony.

## Uruchomienie lokalnie

```bash
npm install
npm start
```

Aplikacja będzie dostępna domyślnie pod adresem:

```text
http://localhost:4200/
```

## Build

```bash
npm run build
```

Przed buildem uruchamia się `generate-sitemap.js`, który generuje `src/sitemap.xml` na podstawie strony głównej, bloga, kursu i wpisów blogowych.

## Sitemap

Ręczne wygenerowanie mapy strony:

```bash
npm run generate-sitemap
```

Mapa strony zawiera:

- `/`
- `/blog`
- `/kurs`
- wszystkie wpisy `/blog/:slug`

## Deploy

Projekt jest przygotowany pod Netlify. Konfiguracja znajduje się w `netlify.toml`.

Build command:

```bash
npm run build
```

Publish directory:

```text
dist/homepage-2.0/browser
```
