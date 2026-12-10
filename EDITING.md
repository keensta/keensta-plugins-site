# Editing the site — quick guide

You only ever need to touch **`hugo.toml`** (site-wide settings) and the
**`content/`** folder (page text). Everything else is the design.

## Which file changes what

| I want to change…                         | Edit this file                         |
|-------------------------------------------|----------------------------------------|
| Site title, logo text, footer, social icons, top menu | `hugo.toml`                |
| Homepage heading, intro text, buttons     | `content/_index.md`                    |
| Text at the top of the Plugins page       | `content/plugins/_index.md`            |
| A plugin's docs, version, changelog       | `content/plugins/<plugin-name>.md`     |
| Terms of Service                          | `content/legal/terms.md`               |
| Privacy / data usage                      | `content/legal/privacy.md`             |
| Contact details                           | `content/contact.md`                   |
| Colours (accent colour etc.)              | `assets/css/site.css` (top of file)    |
| Images / screenshots                      | drop them in `static/img/`             |

## How a page file is laid out

Every `.md` file has two parts:

```
---
title: "POF Trading Post"     <- settings ("front matter") between the --- lines
version: "0.0.1"
---

## Installation                <- normal Markdown text below
1. Do this...
```

Keep the `---` lines, keep the `name: value` format, and put text in "quotes"
if it contains a colon.

## Adding a new plugin

1. Copy `content/plugins/example-plugin.md` → `content/plugins/my-new-plugin.md`
   (the file name becomes the web address: `/plugins/my-new-plugin/`).
   *Or* if you have Hugo installed: `hugo new plugins/my-new-plugin.md`
2. Fill in `title`, `description`, `version`, `status`, links.
3. Write the docs under the second `---`.
4. Set `featured: true` to show it on the homepage.
5. `weight` sets the order (1 = top).
6. `draft: true` hides it from the live site while you work on it.

## Releasing a new version

In the plugin's `.md` file:

1. Change `version: "0.0.2"` and `lastmod: 2026-12-20`.
2. Add a new block at the **top** of `changelog:`

```yaml
changelog:
  - version: "0.0.2"
    date: 2026-12-20
    changes:
      - "Fixed the offers tab not refreshing."
      - "Added sorting by price."
  - version: "0.0.1"      # older entries stay below
    ...
```

The version badge, sidebar, plugin list table and changelog all update automatically.
If you'd rather link to a changelog elsewhere (e.g. GitHub Releases), set
`changelogUrl: "https://..."`.

## Status values

`stable` (green), `beta` / `testing` (amber), `alpha` / `wip` (purple), `deprecated` (red).

## Data usage

List what a plugin sends/stores under `dataUsage:` in its `.md` file. It shows on the
plugin page **and** is pulled into the Privacy page automatically (via the
`{{< plugin-data >}}` line in `privacy.md`). An empty list (`dataUsage: []`) shows
"This plugin does not send any data off your computer."

## Previewing on your PC (optional)

Install Hugo (https://gohugo.io/installation/), then in this folder run:

```
hugo server
```

and open http://localhost:1313 — it refreshes as you save files.
