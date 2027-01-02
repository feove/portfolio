const projects = [
  {
    title: "Toodix",
    team: 1,
    bytes: {
      Python: 45593,
      Makefile: 401,
      Dockerfile: 318,
    },
    estimatedLines: 1800,
    languages: ["python"],
    category: "Tools",
    start: "2026-12",
    end: "2027-01",
    skills: "Python · Linux · Markdown",
    summary: "Prioritize tasks in the Linux terminal and save them in a single Markdown file.",
    story:
      "I built Toodix to manage my tasks without leaving the terminal. Pending tasks sit on the left and completed tasks on the right. Both lists show the highest priorities first.",
    detail:
      "Press Space to mark several tasks, then Enter to finish them together. Toodix updates the progress bar and saves each task as a Markdown checkbox with a priority from 1 to 10.",
    learned:
      "Changing a priority can move a task to another row. I learned to keep the cursor on the task I just edited by finding it again after sorting.",
    steps: [
      "Draw two lists that resize with the terminal.",
      "Add keyboard shortcuts for editing, completing and reopening tasks.",
      "Save both lists to a temporary file before replacing the previous Markdown file.",
    ],
    images: ["toodix.webp"],
    captions: ["Toodix with three tasks pending, two completed and 40% progress"],
    repo: "toodix",
    translations: {
      fr: {
        summary: "Classer ses tâches par priorité dans le terminal Linux et les enregistrer dans un seul fichier Markdown.",
        story:
          "J’ai créé Toodix pour gérer mes tâches sans quitter le terminal. Les tâches à faire s’affichent à gauche et les tâches terminées à droite. Dans chaque liste, les plus urgentes apparaissent en premier.",
        detail:
          "La touche Espace permet de sélectionner plusieurs tâches et Entrée de les terminer ensemble. Toodix met à jour la barre de progression et enregistre chaque tâche dans un fichier Markdown avec une case à cocher et une priorité de 1 à 10.",
        learned:
          "Une tâche peut changer de ligne quand je modifie sa priorité. J’ai appris à la retrouver après le tri pour que le curseur reste sur la tâche que je viens de modifier.",
        steps: [
          "Afficher deux listes qui s’adaptent à la taille du terminal.",
          "Ajouter des raccourcis clavier pour modifier, terminer et rouvrir les tâches.",
          "Écrire les deux listes dans un fichier temporaire avant de remplacer le fichier Markdown.",
        ],
        captions: ["Toodix avec trois tâches à faire, deux terminées et une progression de 40 %"],
      },
      de: {
        summary: "Aufgaben im Linux-Terminal priorisieren und in einer einzigen Markdown-Datei speichern.",
        story:
          "Mit Toodix kann ich meine Aufgaben direkt im Terminal verwalten. Links stehen die offenen Aufgaben, rechts die erledigten. In beiden Listen stehen die wichtigsten Aufgaben ganz oben.",
        detail:
          "Mit der Leertaste markiere ich mehrere Aufgaben und mit der Eingabetaste schließe ich sie gemeinsam ab. Toodix aktualisiert den Fortschrittsbalken und speichert jede Aufgabe mit einem Kontrollkästchen und einer Priorität von 1 bis 10 in Markdown.",
        learned:
          "Wenn ich die Priorität ändere, kann eine Aufgabe die Zeile wechseln. Ich habe gelernt, sie nach dem Sortieren wiederzufinden, damit der Cursor auf der bearbeiteten Aufgabe bleibt.",
        steps: [
          "Zwei Listen an die Größe des Terminals anpassen.",
          "Tastenkürzel zum Bearbeiten, Abschließen und Wiederöffnen von Aufgaben einrichten.",
          "Beide Listen in eine temporäre Datei schreiben und dann die bisherige Markdown-Datei ersetzen.",
        ],
        captions: ["Toodix mit drei offenen und zwei erledigten Aufgaben bei 40 % Fortschritt"],
      },
      zh: {
        summary: "在 Linux 终端里按优先级管理任务，所有任务都保存在同一个 Markdown 文件中。",
        story:
          "我开发了 Toodix，这样就能在终端里直接管理任务。左边是待办任务，右边是已完成的任务。两个列表都把优先级最高的任务排在最前面。",
        detail:
          "用空格键逐个选中多项任务，再按回车键就能一次将它们标记为已完成。Toodix 会更新进度条，并在 Markdown 文件中为每项任务记录一个复选框和 1 到 10 的优先级。",
        learned:
          "修改优先级后，任务可能会移到另一行。我学会了在排序后重新定位刚编辑的任务，让光标跟着它移动。",
        steps: [
          "绘制两个随终端窗口大小自动调整的列表。",
          "添加快捷键，用于编辑、完成和重新打开任务。",
          "先将两个列表写入临时文件，再用它替换原来的 Markdown 文件。",
        ],
        captions: ["Toodix 显示三项待办任务和两项已完成任务，进度为 40%"],
      },
    },
  },
  {
    title: "Sendix",
    video: "sendix.mp4",
    team: 1,
    learned:
      "I learned to keep the draft separate from the pairing session so an expired QR code doesn’t mean retyping a message.",
    bytes: {
      TypeScript: 118761,
      Java: 98188,
      CSS: 48350,
      Shell: 47765,
      Python: 14418,
      JavaScript: 12750,
      Dockerfile: 1207,
      HTML: 837,
    },
    estimatedLines: 8100,
    languages: ["java", "typescript"],
    category: "Tools",
    start: "2026-10",
    end: "2026-12",
    skills: "Java · Spring Boot · React · PostgreSQL",
    summary: "Move files and code between a phone and a laptop by scanning a QR code.",
    story:
      "I used to send files to myself in a chat. I built Sendix so I could bundle a code snippet, notes and attachments in one transfer. The receiver can scan a single-use QR code or draw the same dot pattern within 60 seconds. Both devices get a chance to review the connection before anything is sent.",
    steps: [
      "Write a note and drop files into a local draft.",
      "Pause for five seconds to get a suggested language and filename for each snippet.",
      "Scan the QR code or repeat the dot pattern within a minute.",
      "Check the pairing on both screens before uploading the package.",
      "Preview an image, copy a snippet or download the files together as a ZIP.",
    ],
    images: ["sendix-home.png", "sendix-editor.png", "sendix-pattern.png"],
    repo: "Sendix",
    live: "https://sendix.leo-sibour.workers.dev/",
    detail:
      "The draft stays on the sending device until upload. After five seconds without edits, the editor suggests a language and filename for each snippet. The receiver can copy code, preview images or save several files as a ZIP. Completed packages expire after 24 hours by default.",
    translations: {
      fr: {
        summary: "Envoyer du texte et des fichiers entre deux appareils par QR code.",
        story:
          "Je voulais éviter de m’envoyer mes propres fichiers par messagerie. Je prépare un envoi avec texte, code et fichiers, puis je relie les appareils avec un QR code valable une minute ou un motif de points. Je vérifie ensuite la connexion avant l’envoi.",
        learned:
          "J’ai appris à séparer le brouillon de la session pour le conserver quand le QR code expire.",
        steps: [
          "Rédiger une note et glisser les fichiers dans un brouillon local.",
          "Après cinq secondes de pause, vérifier le langage et le nom proposés pour chaque extrait.",
          "Scanner le QR code ou reproduire le motif en moins d’une minute.",
          "Vérifier l’association sur les deux écrans avant l’envoi.",
          "Prévisualiser une image, copier le code ou télécharger les fichiers en ZIP.",
        ],
        detail:
          "Le brouillon reste sur l’appareil jusqu’à l’envoi. Après cinq secondes de pause, l’éditeur suggère un langage et un nom de fichier. Le destinataire peut copier le code, prévisualiser les images ou télécharger une archive ZIP. Les envois expirent par défaut après 24 heures.",
      },
      de: {
        summary: "Text und Dateien per QR-Code zwischen Geräten übertragen.",
        story:
          "Ich wollte mir Dateien nicht mehr selbst per Chat schicken. In Sendix bündle ich Text, Code und Anhänge. Ein QR-Code oder ein Punktmuster verbindet die Geräte für die Prüfung. Der Code gilt eine Minute.",
        learned:
          "Ich lernte, Entwurf und Kopplung zu trennen, damit ein abgelaufener Code den Entwurf nicht löscht.",
        steps: [
          "Text und Dateien in einem lokalen Entwurf sammeln.",
          "Nach fünf Sekunden den vorgeschlagenen Dateinamen und die Sprache prüfen.",
          "Innerhalb einer Minute den QR-Code scannen oder das Punktmuster zeichnen.",
          "Die Verbindung auf beiden Geräten vor dem Hochladen prüfen.",
          "Bilder ansehen, Code kopieren oder alle Dateien als ZIP speichern.",
        ],
        detail:
          "Der Entwurf bleibt bis zum Upload auf dem Gerät. Nach fünf Sekunden Pause schlägt der Editor Sprache und Dateinamen vor. Empfänger können Code kopieren, Bilder ansehen oder Dateien als ZIP speichern. Pakete laufen standardmäßig nach 24 Stunden ab.",
      },
      zh: {
        summary: "扫码在设备之间传输文本、代码和文件。",
        story:
          "我不想再通过聊天软件给自己发文件。Sendix 可以将文本、代码和附件打包，使用一分钟内有效的二维码或点阵图案配对，再核对设备并发送。",
        learned: "我学会了将草稿与配对会话分开，让二维码过期后也能保留输入内容。",
        steps: [
          "在本地草稿中添加文字和文件。",
          "暂停输入五秒，查看每段代码的语言和文件名建议。",
          "在一分钟内扫码或画出相同的点阵图案。",
          "上传前在两台设备上核对配对信息。",
          "预览图片、复制代码或下载 ZIP 压缩包。",
        ],
        detail:
          "上传前草稿保留在发送设备上。停止编辑五秒后，编辑器会建议代码语言和文件名。接收方可以复制代码、预览图片或下载 ZIP 压缩包。传输包默认在 24 小时后过期。",
      },
    },
  },
  {
    title: "Linux-Hantype",
    team: 1,
    learned:
      "I learned that splitting Pinyin into syllables is only half the job. The order of candidates determines how often I have to interrupt my typing.",
    bytes: {
      Python: 291508,
      Shell: 1777,
    },
    estimatedLines: 7400,
    languages: ["python"],
    duration: "1 month",
    category: "Tools",
    start: "2026-11",
    end: "2026-12",
    skills: "Python · IBus · Linux",
    summary: "Type Mandarin offline on Linux using Pinyin and a local dictionary.",
    story:
      "While learning Mandarin, I wanted to type without switching away from my Linux applications. My Python engine splits a continuous string of Pinyin, looks up characters and phrases locally and passes the candidates to IBus. Typing laoshinihao suggests 老师你好, even offline.",
    steps: [
      "Index characters and phrases by their Pinyin spellings in local dictionaries.",
      "Collect letters in the IBus composition buffer without sending them to the app yet.",
      "Split laoshinihao into syllables and look up combinations such as laoshi and nihao.",
      "Show up to three choices and let Space accept the first one.",
      "Press Enter to keep the raw letters or Escape to discard the composition.",
    ],
    images: ["hantype.jpg", "ime.webp"],
    video: "hantype.mp4",
    repo: "Linux-Hantype",
    detail:
      "I released Linux-Hantype publicly so anyone can type Chinese offline with IBus across multiple Linux distributions. I wanted the keyboard to handle the whole interaction. Space accepts the first suggestion, 1–3 choose a candidate, and Enter keeps the original Pinyin. Escape clears the composition. The installer registers the engine with IBus and asks before installing missing packages.",
    thumbnail: "ime.webp",
    translations: {
      fr: {
        summary: "Saisir du chinois hors ligne sous Linux avec le pinyin.",
        story:
          "Mon moteur Python découpe le pinyin et cherche les expressions dans un dictionnaire local. IBus affiche les candidats dans l’application active. Par exemple, laoshinihao propose 老师你好.",
        learned:
          "J’ai compris que l’ordre des candidats influence la fluidité autant que le découpage des syllabes.",
        steps: [
          "Indexer les caractères et expressions par pinyin dans des dictionnaires locaux.",
          "Conserver les lettres dans le tampon d’IBus avant de les transmettre à l’application.",
          "Découper laoshinihao en syllabes et chercher laoshi et nihao.",
          "Afficher jusqu’à trois choix et valider le premier avec Espace.",
          "Conserver les lettres avec Entrée ou annuler la saisie avec Échap.",
        ],
        detail:
          "Linux-Hantype est un outil public accessible à tous sur plusieurs distributions Linux avec IBus. Tout se fait au clavier. Espace valide la première proposition, les touches 1 à 3 sélectionnent un candidat et Entrée conserve le pinyin. Échap annule la saisie. L’installateur enregistre le moteur dans IBus et demande l’autorisation avant d’ajouter des dépendances.",
      },
      de: {
        summary: "Mit Pinyin unter Linux offline Chinesisch schreiben.",
        story:
          "Meine Python-Engine zerlegt Pinyin und sucht Ausdrücke im lokalen Wörterbuch. IBus zeigt die Vorschläge in der aktiven Anwendung. Aus laoshinihao wird etwa 老师你好.",
        learned:
          "Ich lernte, wie stark die Reihenfolge der Vorschläge den Schreibfluss beeinflusst.",
        steps: [
          "Zeichen und Begriffe lokal nach Pinyin ordnen.",
          "Buchstaben zunächst im Eingabepuffer von IBus sammeln.",
          "Laoshinihao in Silben teilen und nach laoshi und nihao suchen.",
          "Bis zu drei Vorschläge anzeigen und den ersten mit der Leertaste übernehmen.",
          "Mit Enter den Originaltext behalten oder mit Escape abbrechen.",
        ],
        detail:
          "Linux-Hantype steht allen zur Verfügung und läuft mit IBus auf mehreren Linux-Distributionen. Die Leertaste übernimmt den ersten Vorschlag, 1–3 wählen einen Eintrag und Enter behält das Pinyin. Escape verwirft die Eingabe. Der Installer registriert die Engine bei IBus und fragt vor der Installation fehlender Pakete nach.",
      },
      zh: {
        summary: "在 Linux 上用拼音离线输入中文。",
        story:
          "我用 Python 切分连续拼音，在本地词典中查找词组，再通过 IBus 显示候选词。例如输入 laoshinihao 就能选到“老师你好”。",
        learned: "我发现，除了正确分词，候选词的排序也直接影响输入速度。",
        steps: [
          "按拼音建立本地单字和词组索引。",
          "用 IBus 暂存字母，先不提交给应用。",
          "把 laoshinihao 拆成音节，查找 laoshi 和 nihao 等组合。",
          "显示最多三个候选项，用空格选择第一项。",
          "按回车保留原始拼音，或按 Esc 取消输入。",
        ],
        detail:
          "Linux-Hantype 向所有人开放，支持多种使用 IBus 的 Linux 发行版。空格键选择首个候选词，数字键 1–3 选择对应候选词，回车保留原始拼音，Esc 取消输入。安装程序会向 IBus 注册引擎，并在安装缺失依赖前征求同意。",
      },
    },
  },
  {
    title: "Binary Puzzle Solver",
    team: 1,
    learned:
      "I learned to test a rule on a single row before letting it change the whole grid. One wrong deduction can spread quickly.",
    bytes: {
      Python: 6086589,
      PowerShell: 9033,
      Shell: 3239,
    },
    estimatedLines: 1500,
    languages: ["python"],
    category: "Tools",
    start: "2024-12",
    end: "2025-04",
    skills: "Python · Unicode",
    summary: "Fill a binary grid by applying the puzzle’s rules to rows and columns.",
    story:
      "I built a Unicode grid editor so I could test deductions on partially filled puzzles. Two adjacent zeros force a one in the next empty cell. Once a row contains half zeros, its remaining cells must be ones. Each new digit can unlock a deduction in a column.",
    steps: [
      "Enter the clues and leave unknown cells blank in the terminal grid.",
      "Scan each row for pairs. Two adjacent zeros force the next empty neighbor to one.",
      "Fill the remaining cells once half the row contains the same digit.",
      "Apply the same checks vertically and revisit rows affected by new digits.",
      "Compare the result with the original clues in the Unicode display.",
    ],
    images: [
      "screenshot_2_binarypuzzle.png",
      "screenshot_1_binarypuzzle.png",
      "screenshot_3_binarypuzzle.png",
      "screenshot_4_binarypuzzle.png",
    ],
    repo: "binary-puzzle_solver",
    detail:
      "The Python 3.12 interface uses Unicode for the grid and Colorama for terminal colors. I kept the starting grid, the progress indicator and the result visible as distinct stages so I could compare a solution with the clues I entered.",
    translations: {
      fr: {
        summary: "Résoudre une grille binaire en croisant les contraintes.",
        story:
          "Dans mon éditeur Unicode, deux zéros successifs imposent un 1 dans la case suivante. Chaque déduction peut débloquer une colonne, puis une autre ligne.",
        learned:
          "J’ai appris à tester chaque règle sur une ligne isolée avant de la propager à toute la grille.",
        steps: [
          "Saisir les indices et laisser les cases inconnues vides.",
          "Repérer les paires de zéros et placer un 1 dans la case voisine libre.",
          "Compléter une ligne dès qu’un chiffre en occupe la moitié.",
          "Répéter sur les colonnes et réexaminer les lignes modifiées.",
          "Comparer le résultat avec les indices dans la grille Unicode.",
        ],
        detail:
          "L’interface Python 3.12 utilise Unicode pour la grille et Colorama pour les couleurs du terminal. La grille initiale, la progression et le résultat me permettent de comparer la solution aux indices saisis.",
      },
      de: {
        summary: "Binärrätsel mit Zeilen- und Spaltenregeln lösen.",
        story:
          "In meinem Unicode-Raster erzwingen zwei benachbarte Nullen eine Eins im nächsten Feld. Ein neuer Wert kann erst eine Spalte und dann eine weitere Zeile lösen.",
        learned:
          "Ich lernte, jede Regel an einer Zeile zu testen, bevor sie das ganze Raster verändert.",
        steps: [
          "Vorgaben eintragen und unbekannte Felder leer lassen.",
          "Neben zwei Nullen eine freie Nachbarzelle mit einer Eins füllen.",
          "Eine Zeile ergänzen, sobald die Hälfte denselben Wert enthält.",
          "Spalten ebenso prüfen und betroffene Zeilen erneut betrachten.",
          "Das Ergebnis im Unicode-Raster mit den Vorgaben vergleichen.",
        ],
        detail:
          "Die Oberfläche nutzt Python 3.12, Unicode und Colorama für die Terminalfarben. Eingabe, Fortschrittsanzeige und Ergebnis bilden eigene Schritte, damit ich die Lösung mit den Vorgaben vergleichen kann.",
      },
      zh: {
        summary: "根据行列约束解二进制谜题。",
        story:
          "我用 Unicode 绘制可编辑的网格。连续两个 0 后面必须填 1。行中的一次推断可能解开一列，再带动其他行。",
        learned: "我学会了先在单行测试规则，避免错误推断扩散到整个网格。",
        steps: [
          "输入初始数字，未知格留空。",
          "逐行查找连续的两个零，在相邻空格填一。",
          "当某个数字占满一行的一半时，补齐其余格。",
          "对列应用相同规则，再检查受影响的行。",
          "在 Unicode 网格中对照结果和初始数字。",
        ],
        detail:
          "Python 3.12 界面使用 Unicode 绘制网格，用 Colorama 设置终端颜色。输入、求解进度和结果分阶段展示，便于对照初始提示检查答案。",
      },
    },
  },
  {
    title: "Java Terminal Games",
    team: 1,
    learned:
      "I learned to validate a move before advancing the turn. An occupied square should never give the bot a free move.",
    bytes: {
      Java: 36423,
      Makefile: 477,
    },
    estimatedLines: 1000,
    languages: ["java"],
    category: "Games",
    start: "2026-03",
    end: "2026-09",
    skills: "Java 21 · ANSI terminal",
    summary: "Play tic-tac-toe or rock-paper-scissors against a computer opponent.",
    story:
      "I put two games in one terminal collection. In tic-tac-toe, the player and bot alternate moves until a row, column or diagonal is complete or the board fills up. Rock-paper-scissors uses the same input loop to validate choices and keep score over several rounds.",
    steps: [
      "Launch the Java collection with make run and choose a game.",
      "For tic-tac-toe, choose X or O and enter an empty square.",
      "Redraw the board after each player or bot move using ANSI formatting.",
      "Check rows, columns and diagonals before declaring a full board a draw.",
      "In rock-paper-scissors, validate each choice and carry the score into the next round.",
    ],
    images: [
      "tic_tac_toe_screenshot_2.png",
      "tic_tac_toe_screenshot_1.png",
      "shifumi_screenshot.png",
    ],
    repo: "Java-Games",
    detail:
      "I used Java 21 and ANSI terminal formatting. Both games start with make run. In tic-tac-toe the player chooses X or O, while the second game carries the score across rounds.",
    translations: {
      fr: {
        summary: "Affronter un bot au morpion ou au chifoumi dans le terminal.",
        story:
          "J’ai dessiné le plateau en mode texte. Le morpion vérifie les alignements et les égalités. Le chifoumi valide le choix du joueur et suit le score.",
        learned: "J’ai appris à valider le coup avant de passer la main au bot.",
        steps: [
          "Lancer la collection avec make run et choisir un jeu.",
          "Au morpion, choisir X ou O et indiquer une case libre.",
          "Redessiner le plateau en ANSI après chaque coup du joueur ou du robot.",
          "Vérifier les lignes, colonnes et diagonales avant de conclure à un match nul.",
          "À pierre-feuille-ciseaux, valider le choix et conserver le score entre les manches.",
        ],
        detail:
          "J’ai utilisé Java 21 et les séquences ANSI. La commande make run lance la collection. Au morpion on choisit X ou O, tandis que le chifoumi conserve le score d’une manche à l’autre.",
      },
      de: {
        summary: "Im Terminal Tic-Tac-Toe oder Schere, Stein, Papier gegen einen Bot spielen.",
        story:
          "Das Textbrett zeigt jeden Zug. Tic-Tac-Toe prüft Gewinnlinien und Unentschieden. Das zweite Spiel prüft Eingaben und zählt Punkte.",
        learned: "Ich lernte, erst nach einem gültigen Zug den Bot spielen zu lassen.",
        steps: [
          "Die Sammlung mit make run starten und ein Spiel wählen.",
          "Für Tic-Tac-Toe X oder O und ein freies Feld wählen.",
          "Nach jedem Zug das Spielfeld mit ANSI neu zeichnen.",
          "Vor einem Unentschieden alle Reihen, Spalten und Diagonalen prüfen.",
          "Bei Schere, Stein, Papier die Eingabe prüfen und den Punktestand übernehmen.",
        ],
        detail:
          "Die Sammlung startet mit make run und verwendet Java 21 und ANSI-Formatierung. Bei Tic-Tac-Toe wählt man X oder O. Das zweite Spiel behält den Punktestand über mehrere Runden.",
      },
      zh: {
        summary: "在终端里和电脑玩井字棋或石头剪刀布。",
        story: "我用字符绘制棋盘，检查连线与平局。石头剪刀布则会验证玩家输入并累计每轮得分。",
        learned: "我学会了先验证落子，再切换回合，避免无效操作让电脑多走一步。",
        steps: [
          "用 make run 启动并选择游戏。",
          "在井字棋中选择 X 或 O 和一个空格。",
          "玩家或电脑落子后，用 ANSI 重绘棋盘。",
          "判定平局前检查行、列和对角线。",
          "在石头剪刀布中检查输入并累计各轮得分。",
        ],
        detail:
          "游戏使用 Java 21 和 ANSI 终端格式，通过 make run 启动。井字棋允许选择 X 或 O，石头剪刀布会累计多轮得分。",
      },
    },
  },
  {
    title: "Brainix Runner",
    team: 1,
    learned:
      "I learned to tune jumps against real level geometry. A small change in landing detection can make a fair jump feel unpredictable.",
    bytes: {
      Zig: 232195,
      Nix: 3832,
    },
    estimatedLines: 6300,
    languages: ["zig"],
    category: "Games",
    start: "2025-02",
    end: "2025-09",
    skills: "Zig · raylib · GitHub Actions",
    summary:
      "A solo puzzle platformer built in Zig, from movement physics to cross-platform builds.",
    story:
      "I built a platformer in Zig with raylib. Jump timing and collision checks determine whether the player lands on a platform or falls past it. I added sound cues and scene transitions, then used GitHub Actions to build for Windows, Linux and macOS.",
    steps: [
      "Design the title screen, level-selection interface and keyboard-labeled in-game toolbar.",
      "Sketch the gaps and landing zones before placing platforms in a level.",
      "Use Zig’s build system to fetch raylib and launch the game locally.",
      "Update the runner’s position each frame and check where a jump crosses a platform.",
      "Play through the route to tune jump timing, sound cues and scene changes.",
      "Build Windows, Linux and macOS releases through GitHub Actions on main.",
    ],
    images: [
      "brainix-menu.webp",
      "brainix-levels.webp",
      "brainix-play.webp",
      "brainix-plan.webp",
      "brainix.png",
      "setup.webp",
    ],
    captions: [
      "Brainix Runner title screen",
      "Level selection and progress indicators",
      "Gameplay with obstacles and a four-slot keyboard-controlled toolbar",
      "Early puzzle design and scene sketches",
      "Brainix Runner gameplay",
      "Development setup",
    ],
    videoPoster: "brainix-menu.webp",
    video: "brainix.mp4",
    repo: "Brainix-Runner",
    detail:
      "The game runs on Windows, macOS and multiple Linux distributions. Each successful push to the main branch produces playable builds. Players can download a binary directly. For local development I pinned Zig to 0.16.0 and used its build system to bring in raylib, so one command builds and launches the game. The interface connects a pixel-art title screen, a level selector with progress indicators and an in-game toolbar with four keyboard-assigned slots. These screens give the player a clear path from choosing a level to solving its obstacles.",
    translations: {
      fr: {
        summary: "Un jeu de plateforme et de réflexion en Zig et raylib.",
        story:
          "J’ai développé les sauts, les collisions et les transitions. Les effets sonores signalent les actions du personnage. GitHub Actions produit les versions Windows, Linux et macOS.",
        learned:
          "J’ai appris à régler les sauts dans les niveaux réels, où quelques pixels changent la sensation à l’atterrissage.",
        steps: [
          "Concevoir l’écran titre, la sélection des niveaux et la barre d’outils avec ses raccourcis clavier.",
          "Dessiner les sauts et les zones de réception avant de placer les plateformes.",
          "Récupérer raylib et lancer le jeu avec le système de compilation de Zig.",
          "Actualiser la position à chaque image et détecter le contact avec une plateforme.",
          "Parcourir le niveau pour ajuster les sauts, les sons et les transitions.",
          "Compiler pour Windows, Linux et macOS avec GitHub Actions sur main.",
        ],
        detail:
          "Le jeu fonctionne sous Windows, macOS et plusieurs distributions Linux. Chaque mise à jour réussie de la branche principale produit des exécutables prêts à jouer. Pour le développement, j’ai fixé la version de Zig à 0.16.0. Son système de compilation intègre raylib et permet de lancer le jeu en une commande. L’interface relie un écran titre en pixel art, un sélecteur de niveaux avec des indicateurs de progression et une barre de quatre emplacements associés à des touches. Le joueur passe ainsi du choix d’un niveau à ses obstacles.",
      },
      de: {
        summary: "Ein Rätselplattformspiel mit Zig und raylib.",
        story:
          "Ich entwickelte Sprünge, Kollisionen und Szenenwechsel. Geräusche geben Rückmeldung zu Aktionen. GitHub Actions baut die Versionen für Windows, Linux und macOS.",
        learned:
          "Ich lernte, Sprünge im fertigen Level abzustimmen. Schon wenige Pixel beeinflussen die Landung.",
        steps: [
          "Titelbildschirm, Levelauswahl und die Werkzeugleiste mit Tastenzuordnung gestalten.",
          "Abstände und Landeflächen vor dem Platzieren der Plattformen skizzieren.",
          "Über das Zig-Buildsystem raylib laden und das Spiel starten.",
          "Pro Bild die Position aktualisieren und Landungen erkennen.",
          "Beim Durchspielen Sprünge, Tonsignale und Szenenwechsel abstimmen.",
          "Auf main per GitHub Actions für Windows, Linux und macOS bauen.",
        ],
        detail:
          "Das Spiel läuft auf Windows, macOS und mehreren Linux-Distributionen. Nach jedem erfolgreichen Push auf den Hauptbranch stehen fertige Programme bereit. Für die Entwicklung nutze ich Zig 0.16.0. Das Build-System bindet raylib ein, sodass ein Befehl das Spiel baut und startet. Die Oberfläche verbindet einen Pixel-Art-Titelbildschirm, eine Levelauswahl mit Fortschrittsanzeigen und eine Leiste mit vier Tastenplätzen im Spiel. So gelangt der Spieler von der Levelauswahl zu den Hindernissen.",
      },
      zh: {
        summary: "用 Zig 和 raylib 开发的解谜平台游戏。",
        story:
          "我实现了跳跃、碰撞、音效和场景切换，并通过 GitHub Actions 自动构建 Windows、Linux 和 macOS 版本。",
        learned: "我学会了在实际关卡中调整跳跃手感。落地判定相差几个像素就会影响体验。",
        steps: [
          "设计标题画面、关卡选择界面及带键盘快捷键的游戏内工具栏。",
          "放置平台前先画出间距和落点。",
          "用 Zig 构建系统获取 raylib 并在本地运行。",
          "逐帧更新位置，判断角色是否落在平台上。",
          "试玩路线，调整跳跃时机、音效和场景切换。",
          "在 main 分支上用 GitHub Actions 构建三个桌面平台的版本。",
        ],
        detail:
          "游戏可在 Windows、macOS 和多种 Linux 发行版上运行。主分支每次成功构建后都会生成可直接运行的版本。开发环境固定使用 Zig 0.16.0，通过构建系统引入 raylib，一条命令即可编译并启动游戏。 界面由像素风标题画面、带进度标记的关卡选择界面和四个对应键盘按键的游戏内工具栏组成，让玩家从选择关卡顺畅进入障碍挑战。",
      },
    },
  },
  {
    title: "Zig Sudoku",
    team: 1,
    learned:
      "I learned to separate puzzle data from drawing code. I can add another board without changing how the menu works.",
    bytes: {
      Zig: 71171,
    },
    estimatedLines: 1800,
    languages: ["zig"],
    category: "Games",
    start: "2025-03",
    end: "2025-03",
    skills: "Zig · JSON",
    summary: "A desktop Sudoku game with a level selector and preset puzzles.",
    story:
      "I wanted to add new puzzles without rewriting the interface. The menu loads a JSON preset for the selected level. The board keeps the starting clues fixed while the number controls update the selected cell.",
    steps: [
      "Store each starting grid as JSON so puzzles can change independently of the UI.",
      "Map the difficulty buttons to the corresponding presets.",
      "Load the selected grid and mark the original clues as read-only.",
      "Route number input to the selected square and leave locked clues untouched.",
      "Run zig build run and try the same move on an empty square and a fixed clue.",
    ],
    images: ["game_menu.png", "game.png"],
    repo: "Zig_SuDoKu",
    detail:
      "The project uses Zig 0.13. A quick test starts with zig build run. I can also build the executable separately and launch it from zig-out/bin to check the full flow from the difficulty menu to a playable grid.",
    translations: {
      fr: {
        summary: "Un sudoku avec choix de niveau et grilles prédéfinies.",
        story:
          "Le menu charge une grille JSON. Les cases initiales restent fixes tandis que les commandes numériques modifient les cases libres.",
        learned:
          "J’ai appris à séparer les grilles de l’affichage pour ajouter des niveaux sans modifier le menu.",
        steps: [
          "Stocker les grilles en JSON pour les modifier sans toucher à l’interface.",
          "Associer chaque bouton de difficulté à sa grille.",
          "Charger la grille et verrouiller les indices de départ.",
          "Diriger la saisie vers la case sélectionnée sans écraser les indices.",
          "Lancer zig build run et tester un chiffre sur une case libre puis sur un indice.",
        ],
        detail:
          "Le projet utilise Zig 0.13. Je lance une partie avec zig build run ou j’exécute directement le binaire dans zig-out/bin pour tester le parcours du choix de difficulté à la grille.",
      },
      de: {
        summary: "Sudoku mit Levelauswahl und vorbereiteten Rätseln.",
        story:
          "Das Menü lädt ein JSON-Rätsel. Vorgaben bleiben fest, während die Zahlensteuerung freie Felder verändert.",
        learned:
          "Ich lernte, Rätseldaten und Darstellung zu trennen, damit neue Level keine Änderungen am Menü erfordern.",
        steps: [
          "Startfelder als JSON unabhängig von der Oberfläche speichern.",
          "Jede Schwierigkeitsstufe einer Vorlage zuordnen.",
          "Das Raster laden und Vorgaben sperren.",
          "Zahlen nur in das ausgewählte freie Feld schreiben.",
          "Mit zig build run starten und dieselbe Eingabe in einem freien und einem gesperrten Feld testen.",
        ],
        detail:
          "Das Spiel nutzt Zig 0.13. Mit zig build run starte ich einen Test. Über die ausführbare Datei in zig-out/bin kann ich den gesamten Ablauf von der Levelauswahl bis zum Raster prüfen.",
      },
      zh: {
        summary: "带选关菜单和预设题目的数独游戏。",
        story: "菜单从 JSON 加载题目，固定初始数字，玩家可通过数字按钮填写空格。",
        learned: "我学会了把题目数据与绘制逻辑分开，新增题目时无需修改菜单。",
        steps: [
          "用 JSON 保存题目，让界面和题库分开。",
          "将难度按钮关联到对应题目。",
          "载入棋盘并锁定初始数字。",
          "把数字写入选中的空格，保留固定提示。",
          "执行 zig build run，分别测试空格和固定格的输入。",
        ],
        detail:
          "项目使用 Zig 0.13。可以通过 zig build run 快速测试，也可以直接运行 zig-out/bin 中的程序，检查从选择难度到进入棋盘的完整流程。",
      },
    },
  },
  {
    title: "Tiger Compiler",
    team: 4,
    learned:
      "I learned to check the output routine before blaming the sort. A negative number looked wrong because I was printing it as one character.",
    epita: true,
    estimatedLines: 5500,
    languages: ["cplusplus"],
    category: "Systems",
    start: "2026-03",
    end: "2026-03",
    skills: "C++ · Compiler design · Data structures",
    summary: "Exploring the structure of a compiler front end through programs written in Tiger.",
    story:
      "At EPITA I studied how a C++ compiler translates a stream of tokens into an abstract syntax tree. I wrote Tiger programs that traverse linked lists and sort integer arrays. One test exposed a subtle bug in my output code. Converting a digit to a character worked for 0 through 9, but a negative value printed punctuation. The output made it easy to mistake a formatting error for a sorting error.",
    steps: [
      "Start with a single print call to check the compiler and the executable separately.",
      "Follow the tokens from the lexer into the parser’s abstract syntax tree.",
      "Traverse a linked list in Tiger to exercise field access and loop conditions.",
      "Sort an array containing negative values, zero and repeated digits.",
      "Compare the numeric order with the printed characters to isolate the signed output bug.",
    ],
    duration: "3 months",
    example:
      '$ cat hello-tigrou.tig\nprint("Hi Tigrou!\\n")\n\n$ ./rtc -o result hello-tigrou.tig\n$ ./result\nHi Tigrou!',
    images: [],
    restricted: true,
    translations: {
      fr: {
        summary: "Étudier un compilateur C++ à travers des programmes Tiger.",
        story:
          "En équipe, nous avons étudié le passage des jetons à l’arbre syntaxique. J’ai testé des listes et des tris. Les valeurs négatives apparaissaient comme de la ponctuation à cause de la conversion en caractère.",
        learned: "J’ai appris à vérifier l’affichage des nombres avant de mettre en cause le tri.",
        steps: [
          "Compiler un simple appel à print puis exécuter le résultat séparément.",
          "Suivre les jetons jusqu’à l’arbre syntaxique du parseur.",
          "Parcourir une liste chaînée pour tester les champs et les boucles.",
          "Trier un tableau avec nombres négatifs, zéros et doublons.",
          "Comparer l’ordre numérique aux caractères affichés pour isoler le problème de signe.",
        ],
      },
      de: {
        summary: "Einen C++-Compiler mit Tiger-Programmen untersuchen.",
        story:
          "Im Team untersuchten wir den Weg von Tokens zum Syntaxbaum. Ich testete Listen und Sortierverfahren. Eine Zeichenumwandlung gab negative Werte als Satzzeichen aus.",
        learned: "Ich lernte, vor der Sortierung zuerst die Zahlenausgabe zu prüfen.",
        steps: [
          "Einen print-Aufruf kompilieren und das Programm getrennt starten.",
          "Tokens bis zum abstrakten Syntaxbaum verfolgen.",
          "Feldzugriffe und Schleifen an einer verketteten Liste testen.",
          "Ein Array mit negativen Zahlen, Null und Duplikaten sortieren.",
          "Reihenfolge und angezeigte Zeichen vergleichen, um den Fehler bei Vorzeichen zu finden.",
        ],
      },
      zh: {
        summary: "通过 Tiger 程序研究 C++ 编译器前端。",
        story:
          "我们研究了如何把词法单元转换成语法树。我用链表和排序程序进行测试，发现负数被错误地转换成了标点符号。",
        learned: "我学会了在怀疑排序算法之前先检查数字输出逻辑。",
        steps: [
          "先编译一条 print 语句，再单独运行程序。",
          "跟踪词法单元如何组成抽象语法树。",
          "遍历链表，检查字段访问与循环条件。",
          "对包含负数、零和重复值的数组排序。",
          "对照数值顺序与输出字符，定位符号显示问题。",
        ],
      },
    },
  },
  {
    title: "Iboren Website",
    team: 1,
    learned:
      "I learned to design around what a visitor wants first. Someone who has already seen the trailer should be able to go straight to the download.",
    bytes: {
      CSS: 52257,
      HTML: 47208,
      JavaScript: 19116,
    },
    epita: true,
    estimatedLines: 2900,
    languages: ["html5", "css3", "javascript"],
    category: "Websites",
    start: "2024-06",
    end: "2024-07",
    skills: "HTML · CSS · JavaScript",
    summary: "A bilingual release site with a trailer, downloads and a team timeline.",
    story:
      "I built the homepage, download and team pages for our EPITA project. The site introduces the game through its environments and lets visitors read about the team in English or French.",
    steps: [
      "Separate the game overview, team credits and Windows download into distinct pages.",
      "Choose environment shots that show the island and the mountain route.",
      "Place the trailer where visitors can see the switch from parkour to mini-games.",
      "Link the French and English pages so visitors can follow the same route in either language.",
      "Publish on GitHub Pages and follow the path from the homepage to the Windows release.",
    ],
    images: ["HomePage.png"],
    repo: "IborenWebsite",
    live: "https://feove.github.io/IborenWebsite/",
    detail:
      "The game alternates between parkour courses and shorter mini-games. I used the trailer to show that rhythm and gave the Windows release its own download page. GitHub Pages serves the site directly from the repository.",
    translations: {
      fr: {
        summary: "Le site bilingue de Treashunt, avec bande-annonce et téléchargement.",
        story:
          "J’ai construit les pages d’accueil, de téléchargement et de présentation de l’équipe. Les visiteurs découvrent le jeu en français ou en anglais avant de télécharger la version Windows.",
        learned:
          "J’ai appris à rendre le téléchargement accessible sans imposer le passage par la bande-annonce.",
        steps: [
          "Séparer la présentation, l’équipe et le téléchargement Windows.",
          "Choisir des vues de l’île et de la montagne.",
          "Montrer dans la bande-annonce l’alternance entre parcours et mini-jeux.",
          "Relier les pages françaises et anglaises pour conserver le même parcours.",
          "Publier sur GitHub Pages et vérifier le chemin jusqu’au téléchargement.",
        ],
        detail:
          "Le jeu alterne parcours et mini-jeux. La bande-annonce montre ce rythme et une page dédiée propose la version Windows. GitHub Pages publie le site depuis le dépôt.",
      },
      de: {
        summary: "Zweisprachige Website mit Trailer und Download für Treashunt.",
        story:
          "Ich erstellte Startseite, Download und Teamvorstellung. Besucher können das Spiel auf Französisch oder Englisch kennenlernen und die Windows-Version herunterladen.",
        learned: "Ich lernte, den Download auch ohne Umweg über den Trailer erreichbar zu machen.",
        steps: [
          "Überblick, Team und Windows-Download auf eigene Seiten verteilen.",
          "Bilder der Insel und des Bergwegs auswählen.",
          "Den Wechsel zwischen Parkour und Minispielen im Trailer zeigen.",
          "Die französischen und englischen Seiten miteinander verbinden.",
          "Über GitHub Pages veröffentlichen und den Weg zum Download prüfen.",
        ],
        detail:
          "Das Spiel wechselt zwischen Parkour und kurzen Minispielen. Der Trailer zeigt diesen Wechsel, die Windows-Version hat eine eigene Downloadseite. GitHub Pages stellt die Website direkt aus dem Repository bereit.",
      },
      zh: {
        summary: "Treashunt 的双语官网，提供预告片和游戏发行版。",
        story:
          "我制作了首页、下载页和团队介绍页。访客可以用法语或英语了解游戏，并下载 Windows 版本。",
        learned: "我学会了让看过预告片的访客能直接找到下载入口。",
        steps: [
          "将游戏简介、团队和 Windows 下载分到不同页面。",
          "选取岛屿和山路的截图。",
          "用预告片展示跑酷和小游戏之间的切换。",
          "连接法语和英语页面，保持导航一致。",
          "发布到 GitHub Pages，从首页检查下载路径。",
        ],
        detail:
          "游戏在跑酷关卡和短小游戏之间切换。我用预告片展示这种节奏，并为 Windows 版本制作了单独的下载页。网站通过 GitHub Pages 发布。",
      },
    },
  },
  {
    title: "Iboren Mod",
    team: 1,
    learned:
      "I learned to trace a missing item from its Java registration through the resource files to its texture and crafting recipe.",
    bytes: {
      Java: 76868,
    },
    estimatedLines: 2100,
    languages: ["java"],
    category: "Other",
    start: "2025-02",
    end: "2025-02",
    skills: "Java · Minecraft Forge",
    summary: "A Minecraft Forge mod with custom items, recipes and animated entities, available on CurseForge.",
    story:
      "I used Forge to add a bow, armor sets and an animated Ren Archer. Registering an item makes it available to the game, while resource files tell the game how to display it and which ingredients players need to craft it. I grouped the items in their own inventory tab.",
    steps: [
      "Set up Forge 36.2.34 for Minecraft 1.16.5.",
      "Register the ore, bow and armor pieces so the game can identify each one.",
      "Connect resource files to the items and check the Ren Archer animation.",
      "Define crafting ingredients for the Ren and Ibo armor sets.",
      "Package the mod and check that the new items appear together in their creative tab.",
    ],
    images: ["ren_zombie.png", "tab_equiments.png", "custom_cow.png"],
    repo: "Minecraft-Modding-IborenMod",
    curseforge: "https://www.curseforge.com/minecraft/mc-mods/iboren-mobs",
    detail:
      "The mod targets Minecraft 1.16.5 with Forge 36.2.34. I added custom ore, crafting recipes for the Ren and Ibo armor sets, and a dedicated creative inventory group so players can inspect the items before crafting them. I published the mod on CurseForge, where players can download it.",
    translations: {
      fr: {
        summary: "Un mod Minecraft avec équipements et personnages animés, disponible sur CurseForge.",
        story:
          "Avec Forge, j’ai ajouté des armures, un arc et un archer animé. Un onglet rassemble les objets et les recettes définissent leur fabrication.",
        learned:
          "J’ai appris à suivre un objet de son enregistrement Java jusqu’à sa texture et sa recette.",
        steps: [
          "Configurer Forge 36.2.34 pour Minecraft 1.16.5.",
          "Enregistrer le minerai, l’arc et les pièces d’armure.",
          "Associer les ressources aux objets et vérifier l’animation du Ren Archer.",
          "Définir les ingrédients des armures Ren et Ibo.",
          "Assembler le mod et vérifier les objets dans leur onglet créatif.",
        ],
        detail:
          "Le mod cible Minecraft 1.16.5 avec Forge 36.2.34. J’ai ajouté un minerai, les recettes des armures Ren et Ibo et un groupe dans l’inventaire créatif pour examiner les objets avant de les fabriquer. Le mod est publié sur CurseForge, où les joueurs peuvent le télécharger.",
      },
      de: {
        summary: "Eine Minecraft-Mod mit Ausrüstung und Animationen, verfügbar auf CurseForge.",
        story:
          "Mit Forge fügte ich Rüstungen, einen Bogen und einen animierten Bogenschützen hinzu. Ein eigener Reiter bündelt die Gegenstände und Rezepte regeln die Herstellung.",
        learned:
          "Ich lernte, fehlende Gegenstände von der Java-Registrierung bis zur Textur und zum Rezept zu verfolgen.",
        steps: [
          "Forge 36.2.34 für Minecraft 1.16.5 einrichten.",
          "Erz, Bogen und Rüstungsteile registrieren.",
          "Ressourcen zuordnen und die Animation des Ren Archer prüfen.",
          "Rezepte für die Rüstungen Ren und Ibo festlegen.",
          "Die Mod paketieren und den eigenen Kreativ-Tab prüfen.",
        ],
        detail:
          "Die Mod läuft mit Minecraft 1.16.5 und Forge 36.2.34. Ich ergänzte ein Erz, Rezepte für Ren- und Ibo-Rüstungen und eine Gruppe im Kreativinventar, in der sich die Gegenstände vorab ansehen lassen. Die Mod ist auf CurseForge veröffentlicht und steht dort zum Download bereit.",
      },
      zh: {
        summary: "加入装备和动画角色的 Minecraft 模组，已发布至 CurseForge。",
        story:
          "我用 Forge 加入盔甲、弓和带动画的弓箭手。物品集中在单独的标签页中，合成配方决定制作方式。",
        learned: "我学会了从 Java 注册逻辑一路排查到贴图与合成配方。",
        steps: [
          "为 Minecraft 1.16.5 配置 Forge 36.2.34。",
          "注册矿石、弓和盔甲部件。",
          "关联资源文件并检查 Ren Archer 的动画。",
          "定义 Ren 和 Ibo 套装的合成材料。",
          "打包模组，在创造模式的专属标签页核对物品。",
        ],
        detail:
          "模组面向 Minecraft 1.16.5 和 Forge 36.2.34。我加入了自定义矿石、Ren 和 Ibo 盔甲配方，以及用于预览物品的创造模式分组。 模组已发布至 CurseForge，玩家可在该平台下载。",
      },
    },
  },
  {
    title: "Treashunt",
    team: 4,
    learned:
      "I learned to treat a trade as one change. Removing the old item, adding the new one and refreshing both icons have to agree.",
    epita: true,
    trailer: "hZgV6ss62sE",
    estimatedLines: 11000,
    languages: ["csharp"],
    category: "Games",
    start: "2024-01",
    end: "2024-06",
    skills: "Unity · C# · Level design",
    summary: "A four-person adventure game with a forest trail, mountain passes and timed races.",
    story:
      "In our first chapter, the player explores a forest and trades items with villagers. I worked on the route through the forest, the mountain level and the inventory interface. Each trade had to remove the old item and update the visible slots together. I also made the bilingual Iboren website for the release.",
    steps: [
      "Place landmarks along the forest route so players can find their way back to a villager.",
      "Lay out the mountain pass and check the approach to each snowy platform.",
      "Show the item a villager wants before the player commits to a trade.",
      "Remove the offered item and refresh the inventory slots in the same interaction.",
      "Replay the route after each exchange to check the next quest item is visible.",
    ],
    images: ["island.png", "mountain.png", "trade.webp", "beach.webp", "trail.webp"],
    captions: [
      "Forest island seen from above",
      "Snowy mountain level",
      "Trading a sword with a villager",
      "Fishing rod by the beach",
      "Forest trail and lookout",
    ],
    websiteRepo: "IborenWebsite",
    live: "https://feove.github.io/IborenWebsite/",
    restricted: true,
    translations: {
      fr: {
        summary: "Une aventure à quatre développeurs entre forêt et montagne.",
        story:
          "J’ai conçu des parcours en forêt et en montagne, ainsi que l’interface de l’inventaire. Lors d’un échange avec un villageois, les objets et leurs icônes doivent changer ensemble.",
        learned:
          "J’ai appris à traiter le retrait, l’ajout et la mise à jour des icônes comme une seule opération.",
        steps: [
          "Placer des repères en forêt pour retrouver les villageois.",
          "Tracer le col et vérifier l’accès aux plateformes enneigées.",
          "Montrer l’objet demandé avant de valider l’échange.",
          "Retirer l’objet donné et actualiser les cases dans la même interaction.",
          "Rejouer le parcours pour vérifier que le nouvel objet de quête apparaît.",
        ],
      },
      de: {
        summary: "Ein Abenteuer durch Wald und Gebirge von einem Viererteam.",
        story:
          "Ich gestaltete Waldwege, Bergpassagen und die Inventaranzeige. Beim Tausch mit Dorfbewohnern müssen sich Gegenstände und Symbole gemeinsam ändern.",
        learned:
          "Ich lernte, Entfernen, Hinzufügen und Aktualisieren der Symbole als einen Vorgang zu behandeln.",
        steps: [
          "Im Wald Orientierungspunkte für den Rückweg zum Dorf setzen.",
          "Den Bergpass anlegen und die Zugänge zu verschneiten Plattformen prüfen.",
          "Vor dem Tausch den gewünschten Gegenstand anzeigen.",
          "Das abgegebene Objekt entfernen und die Inventarplätze sofort aktualisieren.",
          "Nach dem Tausch prüfen, ob der nächste Questgegenstand sichtbar ist.",
        ],
      },
      zh: {
        summary: "四人合作开发的森林与山地冒险游戏。",
        story:
          "我参与设计了森林路线、山地关卡和背包界面。与村民交易时，物品和对应图标必须同步更新。",
        learned: "我学会了把移除旧物品、添加新物品和刷新图标视为一次操作。",
        steps: [
          "在森林沿途设置地标，方便玩家返回村民身边。",
          "设计山口路线，检查积雪平台的入口。",
          "交易前显示村民需要的物品。",
          "移除交出的物品并同步刷新背包栏。",
          "重新走一遍路线，确认新任务物品可见。",
        ],
      },
    },
  },
  {
    title: "42sh",
    team: 4,
    learned:
      "I learned why every unused pipe end must be closed. A reader can wait forever if another process still holds the write end.",
    epita: true,
    estimatedLines: 4500,
    languages: ["c"],
    mark: "42sh",
    category: "Systems",
    skills: "C · POSIX · Processes",
    summary: "A Unix shell that connects commands with pipes and redirects their output.",
    story:
      "A pipe inside quotes is ordinary text. Outside quotes it connects two processes. The shell makes that distinction while parsing, then connects the commands through file descriptors and waits for them to finish.",
    steps: [
      "Read the command line and track whether each character is inside quotes.",
      "Keep a quoted pipe in its argument and split at an unquoted pipe.",
      "Build a syntax tree that attaches output redirection to the right command.",
      "Connect the writer and reader with a pipe and close unused descriptors.",
      "Wait for the children and check the final status and redirected output.",
    ],
    images: [],
    example: "$ ./42sh\n$ echo hello | tr a-z A-Z > out\n$ cat out\nHELLO\n$ exit",
    restricted: true,
    translations: {
      fr: {
        summary: "Un shell Unix avec tubes et redirections.",
        story:
          "Dans notre shell, une barre verticale entre guillemets reste du texte. Ailleurs, elle relie deux processus. L’analyseur identifie ce rôle avant de brancher les descripteurs.",
        learned: "J’ai appris qu’un seul descripteur d’écriture oublié peut bloquer le lecteur.",
        steps: [
          "Lire la commande en suivant les ouvertures et fermetures de guillemets.",
          "Conserver la barre verticale entre guillemets et séparer les commandes ailleurs.",
          "Rattacher la redirection à la bonne commande dans l’arbre syntaxique.",
          "Relier les processus par un tube et fermer les descripteurs inutiles.",
          "Attendre les processus fils et vérifier le statut et le fichier produit.",
        ],
      },
      de: {
        summary: "Eine Unix-Shell mit Pipes und Umleitungen.",
        story:
          "In unserer Shell bleibt ein senkrechter Strich in Anführungszeichen Text. Sonst verbindet er Prozesse. Der Parser erkennt den Unterschied vor der Ausführung.",
        learned:
          "Ich lernte, dass ein offenes Schreibende den Leser einer Pipe unbegrenzt warten lassen kann.",
        steps: [
          "Die Befehlszeile lesen und Anführungszeichen verfolgen.",
          "Ein zitiertes Pipe-Zeichen als Text behandeln, sonst die Befehle trennen.",
          "Die Umleitung im Syntaxbaum dem passenden Befehl zuordnen.",
          "Die Prozesse verbinden und unbenutzte Deskriptoren schließen.",
          "Auf die Kindprozesse warten und Status sowie Ausgabedatei prüfen.",
        ],
      },
      zh: {
        summary: "支持管道和重定向的 Unix Shell。",
        story:
          "在我们的 Shell 中，引号内的竖线是文本，引号外的竖线连接进程。解析器识别含义后，再连接对应的文件描述符。",
        learned: "我学会了关闭不用的管道端，否则读进程可能一直等不到文件结束。",
        steps: [
          "读取命令行，记录字符是否位于引号内。",
          "保留引号中的竖线，在引号外的竖线处分割命令。",
          "构建语法树，把重定向关联到相应命令。",
          "用管道连接读写进程，关闭多余的描述符。",
          "等待子进程结束并检查退出状态和输出文件。",
        ],
      },
    },
    snippet:
      "#include <stdbool.h>\n\nbool separates_commands(char ch, bool quoted) {\n    return ch == '|' && !quoted;\n}",
  },
  {
    title: "Minimake",
    team: 1,
    learned:
      "I learned how a build tool decides to do nothing. A second run with unchanged inputs became my simplest check for unnecessary work.",
    epita: true,
    estimatedLines: 1300,
    languages: ["c"],
    mark: "minimake",
    category: "Systems",
    skills: "C · Makefiles · Dependency graphs",
    summary: "A build tool that can compile its own source using a Minimakefile.",
    story:
      "Minimake follows each target’s dependencies and compares file timestamps to decide which recipes to run. For a clean self-build, a copy of the tool runs the recipes while the original binary is rebuilt.",
    steps: [
      "Read variables and associate each recipe with its target.",
      "Follow prerequisites from the requested binary down to the source files.",
      "Compare timestamps and rebuild missing targets or those with newer inputs.",
      "Use a separate copy of Minimake to clean and rebuild the original executable.",
      "Run the rebuilt binary again without edits to check that no recipe needs to run.",
    ],
    images: [],
    example:
      "$ cp ./minimake ./bootstrap\n$ ./bootstrap -f Minimakefile clean\n$ ./bootstrap -f Minimakefile minimake\n$ ./minimake -f Minimakefile minimake",
    restricted: true,
    translations: {
      fr: {
        summary: "Un outil de compilation qui sait se reconstruire lui-même.",
        story:
          "Minimake visite les dépendances avant chaque cible et compare les dates de modification. Une copie du programme pilote sa propre reconstruction à partir du Minimakefile.",
        learned:
          "J’ai appris à relancer la compilation sans changement pour repérer le travail inutile.",
        steps: [
          "Lire les variables et associer chaque recette à sa cible.",
          "Remonter les dépendances du binaire jusqu’aux sources.",
          "Recréer les cibles absentes ou plus anciennes que leurs dépendances.",
          "Utiliser une copie de Minimake pour nettoyer puis reconstruire l’exécutable.",
          "Relancer le binaire sans modification et vérifier qu’aucune recette ne s’exécute.",
        ],
      },
      de: {
        summary: "Ein Build-Werkzeug, das sich selbst bauen kann.",
        story:
          "Minimake besucht zuerst die Abhängigkeiten und vergleicht Zeitstempel. Eine Kopie des Programms baut das Original anhand des Minimakefile neu.",
        learned:
          "Ich lernte, unnötige Arbeit durch einen zweiten Lauf ohne Änderungen zu erkennen.",
        steps: [
          "Variablen lesen und Rezepte den Zielen zuordnen.",
          "Abhängigkeiten vom Programm bis zu den Quellen verfolgen.",
          "Fehlende Ziele und solche mit neueren Eingaben neu bauen.",
          "Mit einer Kopie von Minimake das Original entfernen und neu bauen.",
          "Ohne Änderungen erneut starten und prüfen, dass kein Rezept läuft.",
        ],
      },
      zh: {
        summary: "能够编译自身的构建工具。",
        story:
          "Minimake 先遍历依赖，再比较时间戳。构建自身时，由程序副本读取 Minimakefile 并重新生成原程序。",
        learned: "我学会了通过不改动源码的第二次构建来发现多余的编译步骤。",
        steps: [
          "读取变量并把构建命令关联到目标。",
          "从可执行文件沿依赖关系追溯到源文件。",
          "比较时间戳，重建缺失或早于依赖项的目标。",
          "用 Minimake 的副本清理并重新构建原程序。",
          "不改动文件再次运行，确认没有重复构建。",
        ],
      },
    },
    snippet:
      "#include <stdbool.h>\n#include <time.h>\n\nbool needs_build(bool missing, time_t target,\n                 time_t newest_input) {\n    return missing || newest_input > target;\n}",
  },
  {
    title: "Malloc",
    team: 1,
    learned:
      "I learned to account for alignment and metadata as well as payload size. Reusing a free block only works if all three fit.",
    epita: true,
    estimatedLines: 750,
    languages: ["c"],
    mark: "malloc",
    category: "Systems",
    skills: "C · Linux · Virtual memory",
    summary: "A shared library that allocates, resizes and recycles blocks of memory.",
    story:
      "The allocator requests memory from Linux in regions and divides them into smaller blocks. Tracking the size and availability of each block lets later allocations reuse space released by free.",
    steps: [
      "Round each request up to an aligned size and guard against arithmetic overflow.",
      "Look for a free block before asking Linux for another memory region.",
      "Record the block size and mark it available again when free is called.",
      "Check that calloc returns zeroed bytes and realloc preserves the overlapping data.",
      "Inspect the shared library with nm to confirm that only the four allocation functions are exported.",
    ],
    images: [],
    example:
      "$ make -s library\n$ nm -D --defined-only libmalloc.so |\n  awk '{print $3}' | sort\ncalloc\nfree\nmalloc\nrealloc",
    restricted: true,
    translations: {
      fr: {
        summary: "Une bibliothèque qui alloue et réutilise la mémoire en C.",
        story:
          "L’allocateur réserve des régions sous Linux et les découpe en blocs. La taille et l’état de chaque bloc permettent de réutiliser la mémoire libérée.",
        learned:
          "J’ai appris à compter les métadonnées et l’alignement dans l’espace nécessaire à chaque allocation.",
        steps: [
          "Arrondir la taille pour respecter l’alignement sans débordement.",
          "Chercher un bloc libre avant de demander une région à Linux.",
          "Mémoriser la taille et rendre le bloc disponible lors de free.",
          "Vérifier les zéros de calloc et les données conservées par realloc.",
          "Contrôler avec nm que la bibliothèque n’exporte que les quatre fonctions.",
        ],
      },
      de: {
        summary: "Eine Bibliothek zur Speicherverwaltung in C.",
        story:
          "Der Allokator teilt Linux-Speicherbereiche in Blöcke. Größe und Belegungsstatus zeigen, welche Blöcke wiederverwendbar sind.",
        learned:
          "Ich lernte, bei der Größenberechnung auch Ausrichtung und Verwaltungsdaten einzubeziehen.",
        steps: [
          "Die Größe auf die nächste Ausrichtung aufrunden und Überläufe abfangen.",
          "Vor einer neuen Speicheranforderung an Linux einen freien Block suchen.",
          "Die Größe speichern und den Block bei free wieder freigeben.",
          "Nullbytes bei calloc und erhaltene Daten bei realloc prüfen.",
          "Mit nm prüfen, dass die Bibliothek nur die vier Funktionen exportiert.",
        ],
      },
      zh: {
        summary: "用 C 分配和复用内存的动态库。",
        story: "分配器向 Linux 申请内存区域并划分为块，记录大小和占用情况，以便复用已释放的空间。",
        learned: "我学会了在计算空间需求时同时考虑数据、对齐和元数据。",
        steps: [
          "按对齐要求向上取整，检查算术溢出。",
          "向 Linux 申请内存前先查找空闲块。",
          "记录块大小，在 free 时标记为可复用。",
          "验证 calloc 清零以及 realloc 保留原有数据。",
          "用 nm 确认共享库只导出四个分配函数。",
        ],
      },
    },
    snippet:
      "#include <stddef.h>\n#include <stdint.h>\n\nsize_t aligned_size(size_t bytes) {\n    size_t unit = _Alignof(max_align_t);\n    if (bytes > SIZE_MAX - (unit - 1))\n        return 0;\n    return (bytes + unit - 1) / unit * unit;\n}",
  },
  {
    title: "HTTPD",
    team: 1,
    learned:
      "I learned to test headers independently of the body. HEAD should describe the same file as GET while sending no file contents.",
    epita: true,
    estimatedLines: 2200,
    languages: ["c"],
    mark: "httpd",
    category: "Systems",
    skills: "C · TCP sockets · HTTP/1.1",
    summary: "A web server that handles HTTP requests and serves static files.",
    story:
      "The server reads an HTTP request from a TCP socket and resolves the requested path under its document root. A GET request returns the file with its headers. A HEAD request returns only the headers.",
    steps: [
      "Accept a TCP connection and collect bytes until the header terminator arrives.",
      "Read the method, request path and HTTP version from the first line.",
      "Resolve the requested file under the document root and choose a status code.",
      "Write the headers with the file size in bytes and omit the body for HEAD.",
      "Compare GET and HEAD with curl to check that both report the same length.",
    ],
    images: [],
    example:
      "$ curl -s localhost:8080/hello.txt\nHello from HTTPD!\n$ curl -sI localhost:8080/hello.txt\nHTTP/1.1 200 OK\nContent-Length: 18",
    restricted: true,
    translations: {
      fr: {
        summary: "Un serveur HTTP qui distribue des fichiers statiques.",
        story:
          "Le serveur lit une requête TCP, analyse son chemin et trouve le fichier dans la racine du site. GET envoie le contenu et les en-têtes, HEAD uniquement les en-têtes.",
        learned: "J’ai appris à vérifier les en-têtes séparément du corps de la réponse.",
        steps: [
          "Accepter une connexion TCP et lire jusqu’à la fin des en-têtes.",
          "Extraire la méthode, le chemin et la version HTTP de la première ligne.",
          "Chercher le fichier sous la racine du serveur et choisir le statut.",
          "Indiquer la taille en octets et omettre le corps pour HEAD.",
          "Comparer GET et HEAD avec curl pour vérifier la longueur annoncée.",
        ],
      },
      de: {
        summary: "Ein HTTP-Server für statische Dateien.",
        story:
          "Der Server liest die Anfrage über TCP und sucht die Datei im Webverzeichnis. GET liefert Header und Inhalt, HEAD nur die Header.",
        learned: "Ich lernte, die Header unabhängig vom Inhalt der Antwort zu testen.",
        steps: [
          "TCP-Verbindung annehmen und bis zum Ende der Kopfzeilen lesen.",
          "Methode, Pfad und HTTP-Version aus der ersten Zeile lesen.",
          "Die Datei unterhalb des Stammverzeichnisses suchen und den Status wählen.",
          "Die Dateigröße in Bytes angeben und bei HEAD den Inhalt weglassen.",
          "Die Längenangaben von GET und HEAD mit curl vergleichen.",
        ],
      },
      zh: {
        summary: "提供静态文件的 HTTP 服务器。",
        story:
          "服务器从 TCP 连接读取请求，在网站根目录下定位文件。GET 返回响应头和内容，HEAD 只返回响应头。",
        learned: "我学会了单独测试响应头，确保 HEAD 与 GET 描述同一个文件。",
        steps: [
          "接受 TCP 连接，读取到请求头结束标记。",
          "从请求行解析方法、路径和 HTTP 版本。",
          "在文档根目录下查找文件并选择状态码。",
          "写入以字节计的长度，处理 HEAD 时省略正文。",
          "用 curl 对比 GET 与 HEAD 返回的长度。",
        ],
      },
    },
    snippet:
      '#include <stdio.h>\n#include <string.h>\n\nvoid send_ok(FILE *out, const char *method,\n             const char *body) {\n    size_t n = strlen(body);\n    fprintf(out, "HTTP/1.1 200 OK\\r\\n");\n    fprintf(out, "Content-Length: %zu\\r\\n\\r\\n", n);\n    if (strcmp(method, "GET") == 0)\n        fwrite(body, 1, n, out);\n}',
  },
  {
    title: "Ping",
    team: 4,
    learned:
      "I learned to separate identity from permission. A valid login tells the API who is calling, but each action still needs its own access check.",
    epita: true,
    estimatedLines: 4800,
    languages: ["java"],
    category: "Websites",
    skills: "Java · Quarkus · PostgreSQL",
    summary: "CityTrip, a travel app prototype with a booking flow and a Java API.",
    story:
      "The CityTrip prototype takes travelers from a destination and budget to a booking confirmation. The Ping backend stores accounts in PostgreSQL and keeps files on disk. After sign-in, the API checks the caller’s token and permissions before handling a request. File operations stay inside a configured root directory.",
    steps: [
      "Map the CityTrip prototype from destination and budget selection to booking confirmation.",
      "Store accounts and role assignments in PostgreSQL.",
      "Authenticate a user and issue a JSON Web Token for later requests.",
      "Check permissions and keep file paths within the configured storage root.",
      "Create a folder, rename a file and check the result before deleting it.",
    ],
    images: ["citytrip.webp", "login.webp", "search.webp"],
    captions: [
      "CityTrip booking flow from sign-in to trip details",
      "CityTrip sign-in screen",
      "Searching for a trip to Lisbon",
    ],
    restricted: true,
    translations: {
      fr: {
        summary: "CityTrip, une maquette de réservation et une API Java.",
        story:
          "Notre maquette va du choix d’une destination à la confirmation. L’API Quarkus stocke les comptes dans PostgreSQL et les fichiers sur disque. Elle contrôle les droits à chaque requête.",
        learned:
          "J’ai appris à distinguer l’identité de l’utilisateur des actions qu’il est autorisé à réaliser.",
        steps: [
          "Décrire le parcours CityTrip du choix du budget à la confirmation.",
          "Enregistrer comptes et rôles dans PostgreSQL.",
          "Authentifier l’utilisateur et émettre un jeton JWT.",
          "Vérifier les droits et limiter les chemins à la racine configurée.",
          "Créer un dossier, renommer un fichier et vérifier le résultat avant suppression.",
        ],
      },
      de: {
        summary: "CityTrip, ein Reiseprototyp mit Buchungsablauf und Java-API.",
        story:
          "Unser Prototyp führt von der Zielwahl bis zur Bestätigung. Die Quarkus-API speichert Konten in PostgreSQL und Dateien auf der Festplatte. Sie prüft die Rechte bei jeder Anfrage.",
        learned:
          "Ich lernte, die Identität eines Nutzers von seinen Zugriffsrechten zu unterscheiden.",
        steps: [
          "Den CityTrip-Ablauf von der Budgetwahl bis zur Buchung abbilden.",
          "Konten und Rollen in PostgreSQL speichern.",
          "Benutzer anmelden und ein JWT ausstellen.",
          "Rechte prüfen und Dateipfade auf das Stammverzeichnis beschränken.",
          "Ordner anlegen, Datei umbenennen und das Ergebnis vor dem Löschen prüfen.",
        ],
      },
      zh: {
        summary: "CityTrip 旅行预订原型与 Java API。",
        story:
          "我们的原型从选择目的地一直到确认预订。Quarkus API 将账户保存在 PostgreSQL 中，文件存放在磁盘上，并逐次检查请求权限。",
        learned: "我学会了区分身份验证和授权。登录成功并不代表用户可以执行所有操作。",
        steps: [
          "梳理 CityTrip 从选择目的地和预算到确认预订的流程。",
          "在 PostgreSQL 中保存账号和角色。",
          "验证用户身份并签发 JWT。",
          "检查权限，把路径限制在指定存储目录内。",
          "创建文件夹、重命名文件并在删除前检查结果。",
        ],
      },
    },
  },
  {
    title: "NeuroTraffic",
    developing: true,
    mark: "traffic",
    team: 1,
    category: "Tools",
    languages: ["cplusplus", "python"],
    skills: "C++ · Python",
    summary: "A traffic simulator for testing how adaptive signals affect waiting times.",
    story:
      "I’m building a road network simulator to compare fixed traffic lights with adaptive timing. The plan is to run both approaches on the same roads with the same vehicle arrivals, then compare waiting times and queue lengths.",
    learned:
      "Can I shorten a queue at one junction without moving the traffic jam to the next one?",
    steps: [
      "Represent junctions as nodes and one-way road segments as directed edges.",
      "Choose a repeatable vehicle arrival schedule for one small network.",
      "Run a fixed signal cycle and record queue lengths at each junction.",
      "Replay the same arrivals with signal timing that responds to waiting vehicles.",
      "Compare average delays and the longest queues to see whether congestion moves elsewhere.",
    ],
    images: [],
    translations: {
      fr: {
        summary: "Un simulateur pour mesurer l’effet des feux adaptatifs sur le temps d’attente.",
        story:
          "Je développe un simulateur routier pour comparer des feux à cycle fixe et des feux adaptatifs. Sur un même réseau, avec les mêmes arrivées de véhicules, je comparerai les temps d’attente et la longueur des files.",
        learned: "Comment réduire la file à un carrefour sans reporter le bouchon au suivant ?",
        steps: [
          "Modéliser les carrefours et les routes par un graphe orienté.",
          "Définir un scénario reproductible d’arrivée des véhicules.",
          "Mesurer les files avec des feux à cycle fixe.",
          "Rejouer le scénario avec des feux adaptés aux véhicules en attente.",
          "Comparer les attentes moyennes et les files maximales pour repérer les reports de trafic.",
        ],
      },
      de: {
        summary: "Ein Simulator zur Untersuchung adaptiver Ampelschaltungen.",
        story:
          "Ich entwickle einen Verkehrssimulator, um feste und adaptive Ampelphasen bei gleichen Straßen und Fahrzeugankünften zu vergleichen. Dabei möchte ich Wartezeiten und Staulängen messen.",
        learned: "Wie lässt sich ein Stau abbauen, ohne ihn zur nächsten Kreuzung zu verlagern?",
        steps: [
          "Kreuzungen als Knoten und Straßen als gerichtete Kanten modellieren.",
          "Für ein kleines Netz einen wiederholbaren Zufluss festlegen.",
          "Die Warteschlangen bei festen Ampelphasen messen.",
          "Den gleichen Zufluss mit bedarfsabhängigen Ampeln simulieren.",
          "Mittlere Wartezeiten und maximale Staulängen vergleichen, um Verlagerungen zu erkennen.",
        ],
      },
      zh: {
        summary: "用交通仿真测试自适应信号灯对等待时间的影响。",
        story:
          "我正在开发道路交通模拟器，计划在相同路网和车流条件下对比固定配时与自适应信号灯，测量车辆等待时间和排队长度。",
        learned: "怎样缩短一个路口的排队时间，同时避免把拥堵转移到下一个路口？",
        steps: [
          "用节点表示路口，用有向边表示路段。",
          "为小型路网设置可重复的车辆到达时间表。",
          "采用固定配时，记录各路口的队列长度。",
          "保持车流不变，根据等待车辆数量调整信号。",
          "比较平均等待时间和最长队列，检查拥堵是否转移。",
        ],
      },
    },
  },
];
