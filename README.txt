DIGITAL LAUNCHER WEBSITE — VERSION 2

WHAT'S INCLUDED
- Responsive dark premium design for phones, tablets and computers
- Burmese / English language switch (remembers the visitor's choice)
- Animated hero artwork, floating particles and card reveal effects
- Search box and automatically generated category filters
- Unlimited app catalog: there is no six-app limit
- Download buttons become active when a real public APK URL is added

FILES
- index.html: website structure
- styles.css: design, responsive layout and animations
- script.js: language switch, search, categories and app rendering
- apps.js: app catalog — add unlimited app entries here

HOW TO ADD MORE APPS
Open apps.js and copy an existing app object. Paste it inside the APP_CATALOG array, add a comma between objects, and change:
- id: unique short id (e.g. "my-new-app")
- name / nameMm: app name in English and Burmese
- description / descriptionMm: short descriptions
- category: productivity, language, lifestyle, or any new category name
- version: app version
- size: optional file size text
- icon: a single symbol or emoji
- theme: visual style class (love, hymn, keyboard, chat, data, money, or default)
- downloadUrl: public direct APK download URL

When downloadUrl is empty, the button shows "Coming soon" and cannot be clicked.
When downloadUrl contains a valid public APK URL, a Download APK button appears automatically.
Add as many objects as needed. The site has no fixed app count.

PUBLISH ON GITHUB PAGES
1. Create a PUBLIC repository named exactly: rhingling25498-web.github.io
   (If GitHub says the name is unavailable, use another repository and enable Pages in Settings.)
2. Extract this ZIP on your phone or computer.
3. Upload the CONTENTS of this folder to the repository root. Upload index.html, styles.css, script.js, apps.js and README.txt — do not upload only the ZIP.
4. In repository Settings > Pages, select "Deploy from a branch", choose branch "main" and folder "/ (root)", then Save.
5. After deployment, visit https://rhingling25498-web.github.io/

Visitors do not need GitHub accounts to view the website.

IMPORTANT
This ZIP is the website source, not a hosted live website. The download buttons for the six starter apps are placeholders until real APK download URLs are supplied. Do not use private or temporary file links. Use public GitHub Release asset URLs or another stable public file host for APKs.
