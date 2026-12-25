# DEVELOP

The documentation site is [Fumadocs] on Next.js. Content is MDX under
`content/docs/`; the app shell lives in `app/` and `lib/`. Writing docs means
touching `content/` only.

[Fumadocs]: https://fumadocs.dev/

## Run locally

```shell
bun install
bun run dev
```

Open http://localhost:3000.

## Adding a page

1. Create `content/docs/<section>/<topic>.mdx` with a `title` in the frontmatter.
2. Add `<topic>` to `pages` in that folder's `meta.json`, in reading order.
3. Add a `<Card>` for it to the section's `index.mdx`, in the same order.

## Writing

- The docs cover the latest release of Kubernetic. Name buttons, tabs and fields
  in **bold**, spelled as on screen.
- Write for someone using Kubernetic, not for someone developing it. How it is
  built is in [its repository](https://github.com/kubernetichq/kubernetic).
- Release notes are not repeated here: link to the
  [changelog](https://www.kubernetic.com/changelog).

## Screenshots

They show the demo that comes with Kubernetic, never a real cluster: in a
checkout of its repository, `make demo` serves it. Take them dark, 1280×800 at
2x, and save them as WebP, 1920 pixels wide, in an `images` folder beside the
pages that use them:

```shell
cwebp -q 82 -resize 1920 0 screenshot.png -o content/docs/<section>/images/<name>.webp
```

## Deployment

The site is a static export (no server code), so it deploys straight to
[Cloudflare Workers static assets] — no container, no Flux. GitHub Actions
runs a type check and build on every PR and on `main`; pushes to `main` also
deploy the build to https://docs.kubernetic.com/ via `wrangler deploy` (see
`wrangler.jsonc`). PRs are built and type-checked but not previewed.

`public/_redirects`, read by Cloudflare at deploy time, sends the URLs of
earlier versions of the site (4.x, and VuePress before it) to the pages that
cover the same thing now. Moving or removing a page means adding its old URL
there, above the first rule with a `*`: Cloudflare gives exact rules priority
only there.

[Cloudflare Workers static assets]: https://developers.cloudflare.com/workers/static-assets/
