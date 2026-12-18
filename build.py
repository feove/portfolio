from pathlib import Path
from shutil import copy2, copytree


def build():
    root = Path(__file__).resolve().parent
    output = root / "dist"
    output.mkdir(exist_ok=True)

    for pattern in ("index.html", "*.css", "*.js", "Leo-Sibour-CV*.pdf"):
        for path in root.glob(pattern):
            copy2(path, output / path.name)

    for directory in ("fonts", "media"):
        copytree(root / directory, output / directory, dirs_exist_ok=True)


if __name__ == "__main__":
    build()
