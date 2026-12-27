# Léo Sibour — Portfolio

**[View my portfolio](https://feove.github.io/portfolio/)** · [Download my CV](https://feove.github.io/portfolio/Leo-Sibour-CV.pdf)

I’m a software engineering student at EPITA Lyon. I build Linux tools, backend services and games, and I study AI and graph algorithms.

My portfolio brings together personal projects and coursework, with demos, screenshots and what I learned along the way. You can explore it in English, French, German or Simplified Chinese.

Built with HTML, CSS and JavaScript. Hosted on GitHub Pages.

[GitHub](https://github.com/feove) · [LinkedIn](https://www.linkedin.com/in/l%C3%A9o-sibour-a57074278/) · [Email](mailto:leo.sibour@outlook.com)

### Portfolio chat

Quick replies use the public profile, CV facts and project descriptions. They work in English, French, German, Chinese and Spanish. The chat clears when you reset it, change the site language or reload the page.

Choose **Load local AI** to try additional languages and open questions. The first load downloads about 540 MB from Hugging Face and jsDelivr. Qwen2.5-0.5B-Instruct runs in a browser worker through Transformers.js. It receives selected portfolio facts with each question. Generated answers can be inaccurate and language coverage varies. Questions stay in the browser.

Use GitHub Pages or a local server such as `python3 -m http.server 8000` for the model. Quick replies remain available if the download fails or the device runs out of memory.

Edit profile responses in `chat.js`, Spanish replies and language detection in `assistant.js`, timeline text in `locales.js` and project descriptions in `projects.js`.

The CV viewer uses local page previews and clickable PDF annotations. Regenerate them after editing the PDFs with `python cv/render_previews.py` (PyMuPDF and Pillow). The original PDFs remain downloadable.

Two instrumental tracks alternate with a 2.5-second crossfade. Projects select the first track and the CV viewer selects the second. Both follow the music toggle and pause for videos. To regenerate the menu track, run `python tools/compose_music.py` (NumPy and FFmpeg).

“Quiet Orbit” is the original instrumental loop generated for this portfolio with AI assistance. The pixel art hobby sprites and smooth LS favicon are original assets. Regenerate them with `python tools/draw_pixel_art.py` (Pillow).
