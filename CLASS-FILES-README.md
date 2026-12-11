# Website Basics class files

These files add the class tools to the Tidewater Story site. Copy everything into the root of the `tidewaterstory` repo (keep the folders as they are), commit and push. Netlify redeploys on its own.

## What's here

| Path | What it is | Live address |
| --- | --- | --- |
| `resources/website-basics-template/` | The "My Business" practice site: `index.html`, `contact.html`, `css/style.css`, `images/placeholder.svg` | tidewaterstory.com/resources/website-basics-template/ |
| `resources/website-basics-template.zip` | The same practice site as one download, for the before-class email | tidewaterstory.com/resources/website-basics-template.zip |
| `resources/html-editor/` | The in-browser editor: code on the left, live preview on the right, a color picker, Start over, and Download my site (a zip) | tidewaterstory.com/resources/html-editor |
| `resources/names/` | The live sign-up page the newsletter form sends names to. Refreshes every 3 seconds | tidewaterstory.com/resources/names |
| `netlify/functions/names.mjs` | The small program that saves and lists the names (Netlify Functions + Netlify Blobs) | tidewaterstory.com/api/names |
| `package.json` | Tells Netlify to install `@netlify/blobs` for the function | — |

The editor loads its starter code from `resources/website-basics-template/`, so if you change the template, the editor changes too.

## One setting to add in Netlify

Add an environment variable so you can clear the names list after class:

1. In Netlify, open the site, then **Site configuration → Environment variables → Add a variable**.
2. Key: `NAMES_ADMIN_KEY`. Value: any password you choose.
3. Redeploy once (Deploys → Trigger deploy) so the function sees it.

To clear the list: open `tidewaterstory.com/resources/names/?admin`, click **Clear all names** and enter that password.

## How the names demo works

1. Someone types a first and last name in the newsletter box on their "My Business" page and clicks **Sign me up**.
2. The form sends the two fields to `tidewaterstory.com/api/names` (input).
3. The function cleans the text (40 characters max, no code), saves it, and sends the browser on to the names page.
4. The names page shows each person as first name plus last initial, for example "Judy S." (output). Full last names are saved but never shown.

The list holds at most 300 names. No email addresses are collected.

## Before class: test it

- Open the editor, change the business name, click **Contact** in the preview, and change a color in `css/style.css`.
- Fill in the newsletter form in the preview and check that your name shows up on the names page in a new tab.
- Clear the list with your admin key.
