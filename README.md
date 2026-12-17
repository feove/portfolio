# Léo Sibour — Portfolio

Open index.html in a browser. The site includes its fonts, project media and downloadable CV. No package installation is required.

Run `python3 build.py` to copy the public site to dist/. Publish the contents of dist/ to a static host. The editable CV source stays outside the public build.

## Editing

- Edit the page structure in index.html and translated text in locales.js.
- Edit the project entries in projects.js. The filters and counts update automatically. Terminal sessions are illustrative examples. The project briefs and assignment code are excluded.
- To change the PDF, edit cv/build_cv.py and run `python3 cv/build_cv.py` with ReportLab and Pillow installed. This replaces Leo-Sibour-CV.pdf. The site and CV share media/pp_pro.webp.
- Rebuild dist/ after making changes.

## Credits

Treashunt illustrations come from the Iboren team's June 2024 report. The Chaussea logo comes from https://commons.wikimedia.org/wiki/File:Chaussea_logo.jpg. Font licenses are included with each font family.

Language icons from Devicon (https://devicon.dev). The footer character adapts the Bug icon from Pixelarticons (https://pixelarticons.com). License files are included in media. The skull is the feove GitHub avatar.

Project line counts are approximate, based on source sizes when available and scope estimates for other projects. Edit estimatedLines in projects.js. The Treashunt trailer uses a YouTube embed over HTTP(S) and a direct YouTube link when opened locally.

## Editing the portfolio
Choose English, French, German or Simplified Chinese and switch the theme in the navigation. Preferences are stored locally where supported. The PDF remains in English. Edit interface strings in locales.js and project translations, team, learned and bytes fields in projects.js. The bytes fields store a snapshot from GitHub's repository languages API, including any dependencies GitHub counts. Percentages represent bytes, not time spent or lines. School projects with private code display the EPITA notice. The extra screenshots come from feove/binary-puzzle_solver and feove/Java-Games.
