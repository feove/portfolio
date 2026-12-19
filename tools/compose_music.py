from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
import numpy as np
import wave

rate = 44100
beat = 60 / 64
length = round(64 * beat * rate)
mix = np.zeros((length, 2), dtype=np.float64)

def add(start, sound, pan=0):
    samples = (np.arange(len(sound)) + round(start * rate)) % length
    mix[samples, 0] += sound * np.sqrt((1-pan)/2)
    mix[samples, 1] += sound * np.sqrt((1+pan)/2)

def freq(note):
    return 440 * 2 ** ((note-69)/12)

def pad(note, start, hold, pan):
    t = np.arange(round((hold+1.8)*rate))/rate
    f = freq(note)
    env = np.minimum(t/.85, 1) * np.exp(-np.maximum(t-hold, 0)/.55)
    env *= np.minimum((t[-1]-t)/.12,1)
    w = (.55*np.sin(2*np.pi*f*t) + .19*np.sin(2*np.pi*f*1.0025*t) +
         .16*np.sin(2*np.pi*f*.997*t) + .06*np.sin(4*np.pi*f*t))
    add(start, .043*env*w*(.94+.06*np.sin(2*np.pi*.21*t)), pan)

def pluck(note, start, duration, amp, pan):
    t = np.arange(round(duration*rate))/rate
    f = freq(note)
    env = (1-np.exp(-t/.018))*np.exp(-t/(duration*.34))*np.minimum((t[-1]-t)/.09,1)
    w = .76*np.sin(2*np.pi*f*t) + .16*np.sin(2*np.pi*f*2*t) + .055*np.sin(2*np.pi*f*3*t)*np.exp(-t/.19)
    add(start,amp*env*w,pan)
    for delay, gain, side in [(.25,.20,-pan),(.50,.11,pan),(.76,.055,-pan)]:
        add(start+delay,amp*env*w*gain,side)

chords = [
    (40,55,59,62,66), (36,55,59,64,67), (43,54,59,62,66), (38,57,62,64,69),
    (47,54,57,62,66), (36,55,59,64,67), (45,55,60,64,67), (38,57,62,64,66)
]
motif = [
    [(0,71),(1.5,74),(3,78)], [(1,76),(2.5,74)], [(0,71),(2,69),(3,66)], [(1,69),(2.5,74)],
    [(0,78),(2,74),(3.5,71)], [(1,76),(3,79)], [(0,76),(1.5,72),(3,69)], [(0,74),(2,66)]
]
for i, notes in enumerate(chords):
    start = i*8*beat
    for j,n in enumerate(notes):
        pad(n,start,8*beat-.24,(-.42,-.26,.08,.27,.42)[j])
    pluck(notes[0]+12,start,3.5*beat,.075,-.1)
    pluck(notes[0]+12,start+4*beat,3.2*beat,.055,.1)
    for j, idx in enumerate([1,3,2,4,1,2,3,2]):
        pluck(notes[idx]+12,start+(j+.5)*beat,1.8,.037,(-.35,.25)[j%2])
    for offset,n in motif[i]:
        pluck(n,start+offset*beat,2.8,.072,.24)
    for offset,n in motif[(i+1)%8][:2]:
        pluck(n-12,start+(4+offset)*beat,2.7,.052,-.24)

mix += .06*np.roll(mix[:,::-1],round(.071*rate),axis=0)
mix *= .68 / np.max(np.abs(mix))
out = np.int16(np.clip(mix,-1,1)*32767)
media = Path(__file__).resolve().parents[1] / "media"

with TemporaryDirectory() as directory:
    source = Path(directory) / "menu-music.wav"
    with wave.open(str(source), "wb") as f:
        f.setnchannels(2)
        f.setsampwidth(2)
        f.setframerate(rate)
        f.writeframes(out.tobytes())
    run(["ffmpeg", "-y", "-i", str(source), "-c:a", "libvorbis", "-q:a", "4", str(media / "menu-music.ogg")], check=True)
    run(["ffmpeg", "-y", "-i", str(source), "-c:a", "libmp3lame", "-q:a", "5", str(media / "menu-music.mp3")], check=True)
