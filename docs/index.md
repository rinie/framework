---
index: false
---

<style>

.hero {
  margin: 4rem 0;
  text-wrap: balance;
}

.hero h1 {
  font-size: 56px;
  max-width: none;
  min-width: min-content;
  line-height: 1;
  margin: 2rem 0;
}

.hero h2 {
  font-style: normal;
  font-size: 18px;
  line-height: normal;
  color: var(--theme-foreground-muted);
}

.hero .observablehq-pre-container,
.hero pre:not(.observablehq-pre-container pre) {
  margin: 1rem 0;
}

.cta {
  display: flex;
  align-items: center;
  gap: 2rem;
}

@container not (min-width: 560px) {
  .cta {
    flex-direction: column;
    align-items: start;
    gap: 0;
  }
  .cta .observablehq-pre-container,
  .cta pre:not(.observablehq-pre-container pre) {
    width: 100%;
  }
}

.gallery {
  margin: 4rem -1rem;
  gap: 2rem;
  max-width: calc(640px + 2rem);
}

.gallery a {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.gallery img {
  max-width: 100%;
  border-radius: 8px;
  box-shadow: 0 0 0 0.75px rgba(128, 128, 128, 0.2), 0 6px 12px 0 rgba(0, 0, 0, 0.2);
  aspect-ratio: 2500 / 1900;
}

@media (prefers-color-scheme: dark) {
  .gallery img {
    box-shadow: 0 0 0 0.75px rgba(128, 128, 128, 0.2), 0 6px 12px 0 rgba(0, 0, 0, 0.4);
  }
}

.gallery a:not(:hover, :focus) {
  color: var(--theme-foreground-muted);
}

.gallery a:hover img,
.gallery a:focus img {
  box-shadow: 0 0 0 0.75px var(--theme-foreground-focus), 0 6px 12px 0 rgba(0, 0, 0, 0.2);
}

.gallery figcaption {
  font-size: 12px;
  color: inherit;
}

.arrow {
  font-weight: 500;
}

.arrow::after {
  content: "→";
  display: inline-block;
  margin-left: 0.25rem;
}

</style>

<div class="hero">
  <h1>The best dashboards are built with <span style="color: var(--theme-foreground-focus);">code.</span></h1>
  <h2>Create fast, beautiful data apps, dashboards, and reports from the command line. Write Markdown, JavaScript, SQL, Python, R… and any language you like. Free and open-source.</h2>
  <div class="cta">
    <pre data-copy>npx <span class="win">"</span>@observablehq/framework@latest<span class="win">"</span> create</pre>
    <a href="./getting-started" class="small arrow" style="color: var(--theme-foreground-focus);">Get started</a>
  </div>
</div>

<div class="note" label="Unofficial fork">

This site documents [rinie/framework](https://github.com/rinie/framework), a fork based on [Observable Framework 1.13.4](https://github.com/observablehq/framework/releases/tag/v1.13.4). It isn’t made or supported by Observable.

**Why this fork?** To keep Framework up to date with the current long-term support (LTS) versions of the software it builds on. The original’s latest release, from March 2026, still uses DuckDB 1.1.1 and allows Node.js versions that no longer get security fixes:

| | Original 1.13.4 | This fork | Current LTS |
| --- | --- | --- | --- |
| [Node.js](https://nodejs.org/en/about/previous-releases) | 18 or later, but 18 and 20 are no longer supported | 22, 24, or 26, all tested | 26, supported until April 2029 |
| [DuckDB](./lib/duckdb#versioning) | 1.1.1, not supported since February 2025 | 2.0.1 | 2.0, supported until October 2027 |

DuckDB in the browser uses DuckDB-Wasm, which so far offers DuckDB 2.0.1 only as a pre-release.

The main changes are:

- [DuckDB](./lib/duckdb) 2.0.1 instead of 1.1.1, which [changes some behavior](./lib/duckdb#versioning)
- Queries of [remote DuckDB databases](./lib/duckdb#remote-databases) using the Quack protocol
- Updated dependencies, including security fixes; Node.js 22.22.2 or later is required
- Accessibility fixes, and a clear error when a code block imports a name that doesn’t exist, from pull requests to the original project
- A working [deck.gl](./lib/deckgl) example

The fork isn’t published to npm. The install commands on this site, including the one above, install the original.

</div>

<p class="small muted">The live examples below are made and hosted by Observable, using the original Framework. Their source code is also <a href="https://github.com/rinie/framework/tree/main/examples">in this fork</a>.</p>

<div class="gallery grid grid-cols-2">
  <a href="https://observablehq.observablehq.cloud/framework-example-api/" target="_blank">
    <picture>
      <source srcset="./assets/api.webp" media="(prefers-color-scheme: dark)">
      <img src="./assets/api-dark.webp">
    </picture>
    <div class="small arrow">Analyzing web logs</div>
  </a>
  <a href="https://observablehq.observablehq.cloud/framework-example-plot/" target="_blank">
    <picture>
      <source srcset="./assets/plot.webp" media="(prefers-color-scheme: dark)">
      <img src="./assets/plot-dark.webp">
    </picture>
    <div class="small arrow">Observable Plot downloads</div>
  </a>
  <a href="https://observablehq.observablehq.cloud/framework-example-mortgage-rates/" target="_blank">
    <picture>
      <source srcset="./assets/mortgage-rates.webp" media="(prefers-color-scheme: dark)">
      <img src="./assets/mortgage-rates-dark.webp">
    </picture>
    <div class="small arrow">Fixed-rate mortgages</div>
  </a>
  <a href="https://observablehq.observablehq.cloud/framework-example-eia/" target="_blank">
    <picture>
      <source srcset="./assets/eia.webp" media="(prefers-color-scheme: dark)">
      <img src="./assets/eia-dark.webp">
    </picture>
    <div class="small arrow">U.S. electricity grid</div>
  </a>
</div>

**Observable Framework** is an [open-source](https://github.com/observablehq/framework) static site generator for data apps, dashboards, reports, and more. Framework includes a preview server for local development, and a command-line interface for automating builds & deploys.

You write simple [Markdown](./markdown) pages — with interactive charts and inputs in [reactive JavaScript](./javascript), and with data snapshots generated by [data loaders](./data-loaders) in _any_ programming language (SQL, Python, R, and more) — and Framework compiles it into a static site with instant page loads for a great user experience. Since everything is just files, you can use your preferred editor and source control, write unit tests, share code with other apps, integrate with CI/CD, and host apps anywhere.

Framework includes thoughtfully-designed [themes](./themes), [grids](./markdown#grids), and [libraries](./imports) to help you build displays of data that look great on any device, including [Observable Plot](./lib/plot), [D3](./lib/d3), [Mosaic](./lib/mosaic), [Vega-Lite](./lib/vega-lite), [Graphviz](./lib/dot), [Mermaid](./lib/mermaid), [Leaflet](./lib/leaflet), [KaTeX](./lib/tex), and myriad more. And for working with data in the client, there’s [DuckDB](./lib/duckdb), [Arquero](./lib/arquero), [SQLite](./lib/sqlite), and more, too.

Want the best dashboards? [Get started now.](./getting-started)
