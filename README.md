# HORIZON — Website setup and monthly publishing

## Installation (GitHub Pages)

1. Back up the existing repository (download its ZIP or create a backup branch). If you already have a custom domain, preserve its CNAME file and any domain verification files.
2. Extract the supplied ZIP. Upload the **contents** of the Horizon directory into the root of your website repository (not into an extra Horizon folder). Use the branch and publishing directory configured for your site. The instructions below assume `main` and `/ (root)`.
3. Remove the old website files and folders after backing them up, including any `.nojekyll` file. Do not delete `.git` if working locally. Do not remove your custom domain configuration. If a custom workflow already publishes your site, review it before replacing it.
4. In GitHub, open Settings → Pages. Choose Deploy from a branch, main, / (root), and Save. GitHub Pages builds the Jekyll source automatically. No separate server is needed. If the repository already uses Pages with a different branch, use the branch you actually publish from.
5. Check the Pages deployment in Actions and open the published URL. Test Home, Monthly, Archive, Connect and both Listen buttons. Submit a test message only if you want to confirm your existing Formspree account still receives messages.

## Every month: one file

1. In `content/_articles/`, create a new file such as `2026-12-my-new-article.md` (use a unique lowercase filename with hyphens). Copy `content/ARTICLE-TEMPLATE.md` as a starting point.
2. Change title, date and summary in the top section. The date should be `YYYY-MM-DD`; the display uses only month and year. Keep the two `---` lines, and quote title/summary. Use a backslash before internal double quotes.
3. Paste your article below the second `---`, with a blank line between paragraphs. Markdown supports headings, emphasis and links.
4. Commit the file to your publishing branch. The newest dated article appears on the homepage; all other articles appear in the archive, newest first. No other files need editing. Only commit articles you want published: this collection does not automatically hide future-dated drafts. Use distinct dates to avoid ambiguous ordering.

## Structure

- `content/_articles/`: all published articles, past and current. Do not move older ones.
- `content/ARTICLE-TEMPLATE.md`: reusable example, excluded from generated site.
- `_config.yml`: Jekyll configuration.
- `_layouts/`: shared page and article templates.
- `index.html`: homepage and automatic feature.
- `archive/index.html`: automatically generated archive.
- `connect/index.html`: contact form with existing Formspree endpoint.
- `assets/css/style.css`: shared visual design.
- `assets/js/site.js`: scrolling and text-to-speech.
- `assets/images/`: original desert and contact images.
- `provisional/` and `current-month/`: compatibility pages for old links.

## Notes

Dates were assigned October 1 and November 1, 2026 as month labels. Article paragraphs were preserved. The homepage always features the latest published article, even if you skip a month. Archive replaces the old Provisional menu label. Browser voices vary; audio requires browser support. Google Analytics and Formspree identifiers are preserved, but account ownership, live deployments and actual submissions have not been verified. A Jekyll build is required; opening raw HTML from disk will not render Liquid templates. No `.nojekyll` file should be present.
