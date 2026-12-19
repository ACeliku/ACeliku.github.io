# aceliku.github.io

Source of my personal site. Plain HTML and CSS, no build step.

| File | What it is |
|---|---|
| `index.html` | The page. All text lives here. |
| `assets/site.css` | Styles. The colours and fonts are the variables at the top. |
| `assets/site.js` | Three small behaviours: the email link, note highlighting, the diagram reveal. |
| `assets/portrait.jpg` | The photo. Replace the file to change it. |
| `404.html` | Shown for a wrong address. |

## Preview

Open `index.html` in a browser, or serve the folder on localhost with any static server.

## Search engines

`index.html` contains `<meta name="robots" content="noindex">`, which keeps the page out of search results while
still working for anyone who has the link. Delete that line to let search engines list the page.

## Custom domain

In the repository settings, open Pages, enter the domain, and add the DNS records GitHub shows. GitHub adds a
`CNAME` file here. Then change the `og:image` address in `index.html` to the new domain.
