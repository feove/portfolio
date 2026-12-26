from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[1]
out = root / "media" / "hobbies"
out.mkdir(exist_ok=True)

ink = "#1c2b32"
shade = "#344a50"
teal = "#318f83"
mint = "#9ee1c2"
pale = "#e4f5de"
blue = "#65a9ce"
sky = "#b2d9eb"
orange = "#c87540"
gold = "#f7be72"
wood = "#e2a45d"
brown = "#81503d"
violet = "#8e82c7"
white = "#fcf9ef"
grey = "#788b92"

def rect(d, box, color):
    d.rectangle(box, fill=color)

def poly(d, points, color, outline=ink):
    d.polygon(points, fill=color, outline=outline)

def sparkle(d, x, y, color=gold):
    rect(d, (x-2,y,x+2,y), color)
    rect(d, (x,y-2,x,y+2), color)
    rect(d, (x,y,x,y), white)

def note(d,x,y,color):
    rect(d,(x,y,x+1,y+6),color)
    rect(d,(x+1,y,x+4,y+1),color)
    rect(d,(x+3,y+1,x+4,y+3),color)
    rect(d,(x-2,y+5,x+1,y+7),color)
    rect(d,(x-1,y+4,x,y+4),color)

def outline(d, box, fill, border=ink, width=2):
    d.rectangle(box, fill=fill, outline=border, width=width)

def guitar(frame,i):
    d=ImageDraw.Draw(frame)
    wave=[0,-1,-2,-2,-1,0][i]
    y=8+wave
    rect(d,(7,y,8,y+10),ink)
    rect(d,(17,y-2,18,y+8),ink)
    poly(d,[(7,y),(18,y-3),(18,y),(7,y+3)],teal,ink)
    rect(d,(3,y+8,7,y+11),ink)
    rect(d,(4,y+7,6,y+8),ink)
    rect(d,(13,y+6,17,y+9),ink)
    rect(d,(14,y+5,16,y+6),ink)
    if i in (2,3,4):
        rect(d,(21,3,21,7),teal)
        rect(d,(19,6,20,7),teal)
        rect(d,(22,3,23,4),teal)

def programming(frame,i):
    d=ImageDraw.Draw(frame)
    outline(d,(3,4,20,17),teal,ink,1)
    rect(d,(5,6,18,15),ink)
    d.line([(7,8),(9,10),(7,12)],fill=mint)
    rect(d,(11,11,14+(i%3),11),mint)
    rect(d,(10,18,13,19),ink)
    rect(d,(7,20,16,21),ink)

def badminton(frame,i):
    d=ImageDraw.Draw(frame)
    d.line((5,21,13,12),fill=ink,width=3)
    d.line((6,20,13,12),fill=teal)
    d.ellipse((10,2,21,14),fill=ink)
    d.ellipse((12,4,19,12),fill=mint,outline=teal)
    d.line((15,5,15,11),fill=teal)
    d.line((13,8,18,8),fill=teal)
    x,y=[(5,9),(6,6),(7,3),(8,1),(8,3),(6,6)][i]
    poly(d,[(x-2,y),(x+2,y),(x+1,y+4),(x-1,y+4)],white)
    rect(d,(x-1,y+4,x+1,y+5),gold)

def editing(frame,i):
    d=ImageDraw.Draw(frame)
    outline(d,(3,9,21,20),shade,ink,1)
    poly(d,[(3,7),(19,3),(20,6),(4,10)],ink,ink)
    for x,y in [(5,7),(10,6),(15,5)]:
        rect(d,(x,y,x+1,y+1),white)
    poly(d,[(10,12),(10,17),(15,14)],mint,mint)
    if i%3==1: rect(d,(4,18,19,18),gold)
    elif i%3==2: rect(d,(4,18,17,18),teal)

def puzzle(frame,i):
    d=ImageDraw.Draw(frame)
    outline(d,(3,3,20,20),ink,ink,1)
    for row in range(3):
        for col in range(3):
            if (row,col) in ((1,1),(1,2)): continue
            x,y=5+5*col,5+5*row
            rect(d,(x,y,x+3,y+3),(mint,blue,gold)[(row+col)%3])
    x=15-[0,2,4,5,4,2][i]
    rect(d,(x,10,x+3,13),gold)

def detector(frame,i):
    d=ImageDraw.Draw(frame)
    d.line((7,18,17,5),fill=ink,width=2)
    rect(d,(15,4,20,6),teal)
    d.line((18,4,20,2),fill=ink,width=2)
    d.ellipse((2,16,12,21),fill=ink)
    d.ellipse((4,18,10,19),fill=teal)
    if i in (2,3,4):
        d.ellipse((16,17,21,22),fill=gold,outline=brown)
        if i==3: sparkle(d,17,13,teal)

for name,painter in [("guitar",guitar),("programming",programming),("badminton",badminton),("editing",editing),("puzzle",puzzle),("detector",detector)]:
    sheet=Image.new("RGBA",(24*6,24))
    for i in range(6):
        frame=Image.new("RGBA",(24,24))
        painter(frame,i)
        sheet.paste(frame,(24*i,0))
    sheet.save(out/f"{name}.png",optimize=True)

glasses=Image.new("RGBA",(44*8,20))
for i in range(8):
    frame=Image.new("RGBA",(44,20))
    d=ImageDraw.Draw(frame)
    rect(d,(0,5,4,7),ink); rect(d,(39,5,43,7),ink)
    poly(d,[(3,5),(19,5),(21,7),(23,7),(25,5),(40,5),(40,12),(36,16),(29,17),(25,14),(23,10),(21,10),(19,14),(15,17),(8,16),(4,12)],ink)
    poly(d,[(6,7),(17,7),(19,9),(17,13),(14,15),(9,14),(6,11)],"#193b36",shade)
    poly(d,[(27,7),(37,7),(38,11),(35,14),(30,15),(27,13),(25,9)],"#193b36",shade)
    rect(d,(7,7,16,7),teal)
    rect(d,(27,7,36,7),teal)
    if 2<=i<=5:
        x=6+3*(i-2)
        d.line((x+4,8,x,12),fill=mint,width=2)
        d.line((x+25,8,x+21,12),fill=mint,width=2)
        if i==3: sparkle(d,12,7,white)
    glasses.paste(frame,(44*i,0))
glasses.save(out/"glasses.png",optimize=True)

icon=Image.new("RGBA",(256,256))
d=ImageDraw.Draw(icon)
d.ellipse((4,4,251,251),fill=ink)
font=ImageFont.truetype(str(root/"fonts"/"dm-sans"/"DMSans_700Bold.ttf"),144)
d.text((128,128),"LS",font=font,fill=mint,anchor="mm")
for size,name in [(32,"favicon.png"),(64,"favicon-64.png")]:
    icon.resize((size,size),Image.Resampling.LANCZOS).save(root/"media"/name,optimize=True)
