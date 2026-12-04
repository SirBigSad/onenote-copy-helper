# OneNote Copy Helper

A small Android app that makes a renamed copy of a template section in a OneNote notebook, because the OneNote phone app can only copy single pages.

It looks and works like the Windows command prompt. Type HELP in the app for the full list.

| Command | What it does |
|---|---|
| a number | Uses the numbered line above: copies that template section, goes into that group, or prints that page |
| `LIST` | Lists the sections whose names end in "Template" |
| `NEW [kind]` | Inside a section, makes a page from a TEMPLATE page with its subpages, and puts the next free code before the name (`Q0014 - Name`) |
| `CODE [x]` | Shows or sets the code `NEW` uses here |
| `NOTE text` | Saves a dated note to the Inbox section |
| `ASK text`, `DECIDE text` | Adds a dated line to Open Questions or the Decision Log |
| `DIR`, `CD`, `TREE` | Walks the notebook like folders |
| `TYPE name` | Prints a page's text |
| `FIND text` | Searches group, section and page names below where you are |
| `STATS` | Counts below where you are; inside a section, shows which pages have writing |
| `COLOR xy`, `TITLE text`, `CLS`, `VER`, `EXIT` | As in the real thing |

After a new entry is made, the app offers to add a linked line to the matching Index or List page. Every command either reads or adds; none deletes or overwrites what is in the notebook.

Microsoft only copies whole sections in work or school notebooks, so in a personal notebook the app makes the section and recreates the template's pages in it one at a time. The template's "How to Use This Section" page is left out of the copy.

## Install

Open the [Releases page](../../releases) on the phone, tap `OneNoteCopyHelper.apk` in the newest build, then open it to install. Updates install over the old version.

## One-time setup

The app signs in to your Microsoft account through an app registration that you own.

1. On a computer, open portal.azure.com and sign in. If it says you have no directory, sign up for the free Azure account first.
2. Search for "App registrations" and choose New registration.
3. Name it OneNote Copy Helper. For supported account types choose the option that includes personal Microsoft accounts. Leave the redirect address empty and register.
4. Open Authentication, turn "Allow public client flows" to Yes, and save.
5. On the Overview page, copy the Application (client) ID and paste it into the app.

In the app, type PASTE to paste the ID, then press Enter to sign in. The app shows a short code; type OPEN, paste the code on Microsoft's sign-in page and approve. The app asks only for permission to read and write your OneNote notebooks.

## How it is built

- `src/index.html` is the whole app page.
- `.github/workflows/build.yml` wraps it in an Android app on every push and posts the APK under Releases. The Android code is in that file.
- `tests/check.js` runs before each build.

The phone app makes the web requests itself and only allows Microsoft's sign-in service and Microsoft Graph. Your sign-in is kept only on the phone.

The signing key and its password are stored in this repo, so anyone could sign their own build as this app. Install only from this repo's Releases page.
