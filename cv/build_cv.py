
from pathlib import Path
import json
import re
import sys
import subprocess
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit, ImageReader

ROOT = Path(__file__).resolve().parent
summary = (
    "I specialize in AI engineering and graph algorithms at EPITA. "
    "I’m eager to work abroad "
    "on a six-month final-year internship. I want to use graph models to solve problems people face every day, like waiting in traffic."
)
education = [
    ("EPITA  |  Master’s-level studies in Computer Science", "2023 – 2028",
     "Data Science and Artificial Intelligence with Graphs (SCIAg)\nLyon, France"),
    ("Dorset College  |  Erasmus exchange", "2025",
     "Studied operating systems and mobile development in Dublin, Ireland.")
]
experience = [
    ("United Nations  |  Software Engineering Intern", "Sep 2026",
     "Bangkok, Thailand · I work in a team that communicates exclusively in English. "
     "I used AI tools to help migrate Java apps to Spring Boot and built REST APIs and a React interface for managing languages."),
    ("Chaussea  |  Software Development Intern", "2023",
     "Valleroy, France · Learned the basics of WinDev application development\nwith the IT department.")
]

projects = [
    ("Tiger Compiler", "3 months", "C++",
     "Studied how a parser builds an abstract syntax tree. Wrote Tiger programs to traverse lists and sort arrays, then traced incorrect output for negative numbers to the digit formatting code."),
    ("NeuroTraffic", "5 months", "C++, Python",
     "In development · Modeling roads as a directed graph to compare fixed and adaptive traffic lights. I plan to measure queues and delays using the same vehicle arrivals in both simulations."),
    ("Linux-Hantype", "1 month", "Python, IBus",
     "Published a Chinese input tool anyone can use on multiple Linux distributions with IBus. It works offline, splitting Pinyin into syllables and suggesting characters and phrases from local dictionaries."),
    ("Brainix Runner", "7 months", "Zig, raylib",
     "Built a puzzle platformer that runs on Windows, macOS and multiple Linux distributions. Implemented jump physics and collision detection, and automated builds with GitHub Actions.")
]
skills = [
    ("Programming", "C / C++ / C# / Python / Java / Zig / SQL"),
    ("AI & algorithms", "PyTorch / Graph algorithms / Neural networks"),
    ("Web & backend", "Spring Boot / React / REST APIs / PostgreSQL"),
    ("Systems & delivery", "Linux / Docker / Git / GitHub Actions / CMake")
]
languages = [("French", "Native"), ("English", "B2–C1"), ("German", "A2"), ("Mandarin Chinese", "A1")]
colors = {
    "Education": "#265DAD",
    "Experience": "#724AA0",
    "Projects": "#AB4C22",
    "Technical Skills": "#146B83",
    "Languages": "#A1325B"
}

translations = json.loads((ROOT / "translations.json").read_text(encoding="utf-8"))
if len(sys.argv) == 1:
    for language in ["en", *translations]:
        subprocess.run([sys.executable, __file__, language], check=True)
    sys.exit()

lang = sys.argv[1]
tag = "AI & Software Engineering  /  Available January 2028"
titles = dict(zip(colors, colors))
titles.update(Education="Educations", Experience="Experiences")
portfolio = "Portfolio"
if lang != "en":
    data = translations[lang]
    tag = data["tag"]
    summary = data["summary"]
    titles = dict(zip(colors, data["titles"]))
    education, experience = data["rows"][:2], data["rows"][2:]
    projects = [(name, data["months"][i], stack, data["descriptions"][i])
                for i, (name, _, stack, _) in enumerate(projects)]
    skills = [(data["skills"][i], data["ai"] if i == 1 else value)
              for i, (_, value) in enumerate(skills)]
    languages = [(data["languages"][i], level if i else data["native"])
                 for i, (_, level) in enumerate(languages)]

languages[2], languages[3] = languages[3], languages[2]

for face, weight in [("Body", "400Regular"), ("Bold", "700Bold")]:
    file = f"SC-{face}.ttf" if lang == "zh" else f"Lato_{weight}.ttf"
    pdfmetrics.registerFont(TTFont(face, str(ROOT / "fonts" / file)))

def wrap(value, face, size, limit):
    if lang != "zh":
        return simpleSplit(value, face, size, limit)
    lines = []
    for paragraph in value.splitlines():
        current = ""
        for char in re.findall(r"(?:[a-zA-Z0-9]+|.)[，。；、]?", paragraph):
            if pdfmetrics.stringWidth(current + char, face, size) > limit:
                lines.append(current)
                current = ""
            current += char
        lines.append(current)
    return lines

suffix = "" if lang == "en" else "-" + lang.upper()
width, height = A4
left, right = 36, width-36
ink, blue, grey = "#17233B", "#305585", "#394557"
pdf = Canvas(str(ROOT.parent / f"Leo-Sibour-CV{suffix}.pdf"), pagesize=A4)
pdf.setTitle("Léo Sibour | " + tag)
pdf.setAuthor("Léo Sibour")

def text(x, y, value, size=10, font="Body", color=grey, link=None):
    length = pdfmetrics.stringWidth(value, font, size)
    assert x+length <= right+1 and y>24, (value,y)
    pdf.setFillColor(HexColor(color))
    pdf.setFont(font, size)
    pdf.drawString(x,y,value)
    if link:
        pdf.linkURL(link,(x,y-2,x+length,y+size))
    return x+length

def paragraph(y, value, limit, size=10):
    for line in wrap(value, "Body", size, limit):
        text(left,y,line,size)
        y -= 14.2
    return y

def heading(y, title, start=left, stop=right):
    mid = (start+stop)/2
    group_width = pdfmetrics.stringWidth(titles[title], "Bold", 12)
    half = group_width / 2
    color = colors[title]
    pdf.setStrokeColor(HexColor(color), alpha=0.42)
    pdf.setLineWidth(.6)
    pdf.line(start,y+4,mid-half-12,y+4)
    end = text(mid-half,y,titles[title],12,"Bold",color)
    pdf.line(end+12,y+4,stop,y+4)
    return y-28

def icon(x, baseline, kind, color=blue):
    pdf.saveState()
    pdf.translate(x, baseline)
    pdf.setLineWidth(.9)
    pdf.setStrokeColor(HexColor(color))
    if kind == "mail":
        pdf.rect(0,0,11,8)
        pdf.lines([(0,8,5.5,3.5),(5.5,3.5,11,8)])
    elif kind == "code":
        pdf.lines([(3,7,0,4),(0,4,3,1),(8,7,11,4),(11,4,8,1),(4.5,0,6.5,8)])
    else:
        pdf.lines([(1,0,10,9),(4,9,10,9),(10,9,10,3)])
    pdf.restoreState()

logos = {
    "EPITA": ("epita.webp", 44),
    "Dorset College": ("dorset.webp", 31),
    experience[0][0].split("|")[0].strip(): ("un.webp", 42),
    "Chaussea": ("chaussea.jpg", 36),
}

def section(y, title, rows):
    y = heading(y, title)
    content_x = left + 56
    date_column = right - 76
    for label, date, detail in rows:
        end = text(content_x, y, label, 11.1, "Bold", ink)
        date_x = right - pdfmetrics.stringWidth(date, "Body", 9.6)
        assert end <= date_column <= date_x
        text(date_x, y, date, 9.6)
        lines = wrap(detail, "Body", 10.4, date_column - content_x)
        for row, line in enumerate(lines):
            line_y = y - 15 - row * 14.2
            assert text(content_x, line_y, line, 10.4) <= date_column

        organization = label.split("|")[0].strip()
        if organization in logos:
            filename, logo_width = logos[organization]
            image = ImageReader(str(ROOT / "logos" / filename))
            w, h = image.getSize()
            logo_height = logo_width * h / w
            center_y = (y + 8 + line_y - 2) / 2
            pdf.drawImage(image, left + (44 - logo_width) / 2, center_y - logo_height / 2,
                          logo_width, logo_height, mask="auto")
        y = line_y - (32 if lang == "zh" else 26)
    return y - 5

name_end = text(left,788,"Léo Sibour",30,"Bold",ink)
icon(name_end+12,791,"external")
link_end = text(name_end+28,791,"LinkedIn",10.6,"Bold",blue)
pdf.linkURL("https://www.linkedin.com/in/l%C3%A9o-sibour-a57074278/",
            (name_end+9,788,link_end+3,804))
icon(link_end+11,791,"external")
portfolio_start = link_end + 25
portfolio_end = text(portfolio_start,791,portfolio,10.6,"Bold",blue)
assert portfolio_end < right-118
pdf.linkURL("https://feove.github.io/portfolio/",(link_end+8,788,portfolio_end+3,804))
text(left,764,tag,11,"Bold",blue)

email = "leo.sibour@outlook.com"
email_width = pdfmetrics.stringWidth(email,"Body",10)
email_x = right-email_width
icon(email_x-16,698,"mail")
text(email_x,698,email,10,"Body",blue)
pdf.linkURL("mailto:"+email,(email_x-18,695,right,709))
photo_x = (email_x-16+right-80)/2
y = paragraph(735,summary,right-left-email_width-35,10.8)

photo = ImageReader(str(ROOT.parent / "media" / "pp_pro.webp"))
pdf.saveState()
clip = pdf.beginPath()
clip.rect(photo_x,715,80,100)
pdf.clipPath(clip,stroke=0)
pdf.drawImage(photo,photo_x-40,815-(640-112)/3,160,640/3)
pdf.restoreState()
pdf.setStrokeColor(HexColor("#121212"))
pdf.setLineWidth(1.6)
pdf.rect(photo_x,715,80,100)
y = section(min(y,688)-7,"Experience",experience)
y = section(y,"Education",education)
y = heading(y,"Projects")
gap = 24
column = (right-left-gap)/2
second = left+column+gap
repositories = {
    "Linux-Hantype": "https://github.com/feove/Linux-Hantype",
    "Brainix Runner": "https://github.com/feove/Brainix-Runner",
}

def project(x, y, item):
    name, date, stack, detail = item
    linked = name in repositories
    if linked:
        icon(x, y, "external", blue)
    end = text(x + (16 if linked else 0), y, name, 11.4, "Bold", ink)
    if linked:
        pdf.linkURL(repositories[name], (x-2, y-4, end+2, y+13), thickness=0)
    end = text(end+6,y,"/  "+date,9.4,"Body",grey)
    end = text(end+5,y,"·  "+stack,9.5,"Bold",colors["Projects"])
    assert end <= x+column, (name,end-x,column)
    lines = wrap(detail,"Body",10.4,column)
    for row,line in enumerate(lines):
        text(x,y-17-row*14,line,10.4)
    return y-17-len(lines)*14

for index in range(0,len(projects),2):
    row = projects[index:index+2]
    y = min(project(x,y,item) for x,item in zip((left,second),row))-17

y = heading(y-7,"Technical Skills")
for index in range(0,len(skills),2):
    for x,(label,value) in zip((left,second),skills[index:index+2]):
        text(x,y,label,10.8,"Bold",ink)
        assert pdfmetrics.stringWidth(value,"Body",10.2) <= column, value
        text(x,y-17,value,10.2)
    y -= 42

y = heading(y-2,"Languages")
lengths = [pdfmetrics.stringWidth(label,"Bold",10.5)+7+pdfmetrics.stringWidth(level,"Body",10.5)
           for label,level in languages]
space = (right-left-sum(lengths))/(len(languages)-1)
x = left
for label,level in languages:
    end = text(x,y,label,10.5,"Bold",ink)
    x = text(end+7,y,level,10.5)+space
print(lang, "bottom margin", y)
pdf.save()
