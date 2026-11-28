# Possible future integrations (not built)

The site is static and hosted on GitHub Pages: there is no server, no database and no secret
storage. The features below are deliberately **not** implemented. Each needs Ericka's approval
before anything is registered, installed or deployed. Nothing here may put an API key, a database
credential or private data in the client-side bundle.

## Personal Library: natural-language search

A visitor types "a slow-burn romance with letters" and gets matching books.

- **Static first (no backend):** generate a small search index at build time (titles, authors,
  genres, and approved descriptions only) and add synonym lists, e.g. "letters" for "epistolary".
  It costs nothing and is private by construction.
- **AI-assisted (needs a backend):** a serverless function (for example Cloudflare Workers or
  Netlify Functions) holds the model API key as a secret, receives the query, sends it to the model
  together with the public book list, and returns book ids. Required: key held only on the server,
  a per-IP rate limit, a maximum query length, a response cache, a spending cap on the API
  account, and a fallback to static search when the function is unavailable. GitHub Pages can keep
  serving the site; only the function lives elsewhere.

## Personal Library: visitor book recommendations

Visitors suggest a book for Ericka to read.

- Do not insert public submissions directly into anything that is displayed.
- Workable options: a hosted form service (submissions arrive by email or in a private dashboard),
  or a serverless endpoint that writes to a private store.
- Required: input validation (title and author length limits, no URLs or HTML), spam protection
  (a honeypot field plus a privacy-respecting challenge such as Cloudflare Turnstile), rate
  limiting, and **moderation**. Nothing becomes public until Ericka approves it, and approved
  recommendations are then added to the site's data and published with the next build.
- Collect as little as possible: no names or emails unless the visitor wants a reply, a stated
  retention period, and a short privacy note beside the form.

## Correspondence: a contact form

GitHub Pages cannot send email. Until a form is approved, the Contact page links only to working
channels (LinkedIn, GitHub and, once approved, an email address).

- **Hosted form service** (e.g. Formspree, Basin, Web3Forms): the form posts to the service, which
  forwards messages by email. It is the simplest option. Check its privacy policy and data
  location, and turn on its spam filtering. The form's public endpoint id is not a secret, but
  limit it to the site's domain.
- **Serverless endpoint:** a function validates the input and sends the message through an email
  API whose key is a server-side secret.
- Required either way: server-side validation (lengths and a valid reply address), a honeypot and/or
  Turnstile, rate limiting, no storage of messages beyond delivery unless needed, an
  accessible form (labels, error messages linked to fields, a success message announced to screen
  readers), and the CSP `form-action` updated to the service's domain only.
