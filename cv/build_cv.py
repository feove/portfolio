
from pathlib import Path
import json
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
    "on a six-month final-year internship."
)
education = [
    ("EPITA  |  Engineering degree in Computer Science", "2023 – 2028",
     "Master’s level · Data Sciences and Artificial Intelligence with Graphs (SCIAg)\nLyon, France"),
    ("Dorset College  |  Erasmus exchange", "2025",
     "Studied operating systems and mobile development in Dublin, Ireland.")
]
experience = [
    ("United Nations  |  Software Engineering Intern", "Sep 2026",
     "Bangkok, Thailand · Helped migrate Java applications to Spring Boot using AI tools. "
     "Built REST APIs and a React interface for managing languages."),
    ("Chaussea  |  Software Development Intern", "2023",
     "Valleroy, France · Learned the basics of WinDev application development\nwith the IT department.")
]

projects = [
    ("Tiger Compiler", "3 months", "C++",
     "Studied parsing and abstract syntax trees. Wrote Tiger programs to traverse linked lists and sort arrays.", None),
    ("NeuroTraffic", "5 months", "C++, Python",
     "In development · Simulating traffic to test whether AI can reduce waiting times at traffic lights.", None),
    ("Linux-Hantype", "1 month", "Python, IBus",
     "Built an offline Linux input method that turns Pinyin into Chinese character and phrase suggestions.",
     "https://github.com/feove/Linux-Hantype"),
    ("Brainix Runner", "7 months", "Zig, raylib",
     "Built a puzzle platformer with custom movement, collision detection and level transitions.",
     "https://github.com/feove/Brainix-Runner")
]
skills = [
    ("Programming", "C / C++ / Java / Python / Zig / C# / SQL / JavaScript"),
    ("Frameworks & libraries", "PyTorch / Spring Boot / React / raylib"),
    ("Data & infrastructure", "PostgreSQL / MySQL / Docker / Cloudflare"),
    ("Tools & systems", "Git / GitHub / GitLab / Arch Linux / CMake / Maven"),
    ("Backend engineering", "REST APIs / Role-based access control"),
    ("Development tools", "VS Code / Zed / JetBrains IDEs / Unity")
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
if lang != "en":
    data = translations[lang]
    tag = data["tag"]
    summary = data["summary"]
    titles = dict(zip(colors, data["titles"]))
    education, experience = data["rows"][:2], data["rows"][2:]
    projects = [(name, data["months"][i], stack, data["descriptions"][i], url)
                for i, (name, _, stack, _, url) in enumerate(projects)]
    skills = [(data["skills"][i], data["access"] if i == 4 else value)
              for i, (_, value) in enumerate(skills)]
    languages = [(data["languages"][i], level if i else data["native"])
                 for i, (_, level) in enumerate(languages)]

for face, weight in [("Body", "400Regular"), ("Bold", "700Bold")]:
    file = f"SC-{face}.ttf" if lang == "zh" else f"Lato_{weight}.ttf"
    pdfmetrics.registerFont(TTFont(face, str(ROOT / "fonts" / file)))

def wrap(value, face, size, limit):
    if lang != "zh":
        return simpleSplit(value, face, size, limit)
    lines = []
    for paragraph in value.splitlines():
        current = ""
        for char in paragraph:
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
    profile = "github.com/feove"
    group_width = pdfmetrics.stringWidth(titles[title], "Bold", 12)
    if title == "Projects":
        group_width += 30 + pdfmetrics.stringWidth(profile, "Body", 10)
    half = group_width / 2
    color = colors[title]
    pdf.setStrokeColor(HexColor(color), alpha=0.42)
    pdf.setLineWidth(.6)
    pdf.line(start,y+4,mid-half-12,y+4)
    end = text(mid-half,y,titles[title],12,"Bold",color)
    if title == "Projects":
        icon(end+13,y,"code",color)
        link_end = text(end+30,y,profile,10,"Body",color)
        pdf.linkURL("https://github.com/feove",(end+10,y-4,link_end+3,y+12))
        end = link_end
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
        y = line_y - (34 if lang == "zh" else 29)
    return y - 5

name_end = text(left,788,"Léo Sibour",30,"Bold",ink)
icon(name_end+19,791,"external")
link_end = text(name_end+35,791,"LinkedIn",10.6,"Bold",blue)
pdf.linkURL("https://www.linkedin.com/in/l%C3%A9o-sibour-a57074278/",
            (name_end+16,788,link_end+3,804))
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
y=section(min(y,688)-7,"Education",education)
y=section(y,"Experience",experience)
y = heading(y,"Projects")
gap = 24
column = (right-left-gap)/2
second = left+column+gap
def project(x, y, item):
    name, date, stack, detail, url = item
    color = colors["Projects"] if url else grey
    title_x = x
    if url or name == "NeuroTraffic":
        icon(x,y,"external" if url else "code",color)
        title_x += 17
    end = text(title_x,y,name,11.4,"Bold",ink)
    if url:
        pdf.linkURL(url,(x-2,y-4,end+2,y+12))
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
