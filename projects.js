const projects = [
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
      "Compose a package of text and files",
      "Pair the devices and verify the pattern",
      "Preview and download the contents",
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
        steps: ["Préparer l’envoi", "Associer les appareils", "Vérifier et télécharger"],
        detail:
          "Le brouillon reste sur l’appareil jusqu’à l’envoi. Après cinq secondes de pause, l’éditeur suggère un langage et un nom de fichier. Le destinataire peut copier le code, prévisualiser les images ou télécharger une archive ZIP. Les envois expirent par défaut après 24 heures.",
      },
      de: {
        summary: "Text und Dateien per QR-Code zwischen Geräten übertragen.",
        story:
          "Ich wollte mir Dateien nicht mehr selbst per Chat schicken. In Sendix bündle ich Text, Code und Anhänge. Ein QR-Code oder ein Punktmuster verbindet die Geräte für die Prüfung. Der Code gilt eine Minute.",
        learned:
          "Ich lernte, Entwurf und Kopplung zu trennen, damit ein abgelaufener Code den Entwurf nicht löscht.",
        steps: ["Paket vorbereiten", "Geräte koppeln", "Prüfen und herunterladen"],
        detail:
          "Der Entwurf bleibt bis zum Upload auf dem Gerät. Nach fünf Sekunden Pause schlägt der Editor Sprache und Dateinamen vor. Empfänger können Code kopieren, Bilder ansehen oder Dateien als ZIP speichern. Pakete laufen standardmäßig nach 24 Stunden ab.",
      },
      zh: {
        summary: "扫码在设备之间传输文本、代码和文件。",
        story:
          "我不想再通过聊天软件给自己发文件。Sendix 可以将文本、代码和附件打包，使用一分钟内有效的二维码或点阵图案配对，再核对设备并发送。",
        learned: "我学会了将草稿与配对会话分开，让二维码过期后也能保留输入内容。",
        steps: ["准备传输内容", "配对设备", "核对并下载"],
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
      "Prepare character and phrase dictionaries",
      "Segment continuous Pinyin",
      "Display candidates through IBus",
    ],
    images: ["hantype.jpg", "ime.webp"],
    video: "hantype.mp4",
    repo: "Linux-Hantype",
    detail:
      "I wanted the keyboard to handle the whole interaction. Space accepts the first suggestion, 1–3 choose a candidate, and Enter keeps the original Pinyin. Escape clears the composition. The installer registers the engine with IBus and asks before installing missing packages.",
    thumbnail: "ime.webp",
    translations: {
      fr: {
        summary: "Saisir du chinois hors ligne sous Linux avec le pinyin.",
        story:
          "Mon moteur Python découpe le pinyin et cherche les expressions dans un dictionnaire local. IBus affiche les candidats dans l’application active. Par exemple, laoshinihao propose 老师你好.",
        learned:
          "J’ai compris que l’ordre des candidats influence la fluidité autant que le découpage des syllabes.",
        steps: [
          "Préparer les dictionnaires",
          "Segmenter le pinyin",
          "Afficher les candidats avec IBus",
        ],
        detail:
          "Tout se fait au clavier. Espace valide la première proposition, les touches 1 à 3 sélectionnent un candidat et Entrée conserve le pinyin. Échap annule la saisie. L’installateur enregistre le moteur dans IBus et demande l’autorisation avant d’ajouter des dépendances.",
      },
      de: {
        summary: "Mit Pinyin unter Linux offline Chinesisch schreiben.",
        story:
          "Meine Python-Engine zerlegt Pinyin und sucht Ausdrücke im lokalen Wörterbuch. IBus zeigt die Vorschläge in der aktiven Anwendung. Aus laoshinihao wird etwa 老师你好.",
        learned:
          "Ich lernte, wie stark die Reihenfolge der Vorschläge den Schreibfluss beeinflusst.",
        steps: ["Wörterbücher vorbereiten", "Pinyin zerlegen", "Vorschläge mit IBus anzeigen"],
        detail:
          "Die Leertaste übernimmt den ersten Vorschlag, 1–3 wählen einen Eintrag und Enter behält das Pinyin. Escape verwirft die Eingabe. Der Installer registriert die Engine bei IBus und fragt vor der Installation fehlender Pakete nach.",
      },
      zh: {
        summary: "在 Linux 上用拼音离线输入中文。",
        story:
          "我用 Python 切分连续拼音，在本地词典中查找词组，再通过 IBus 显示候选词。例如输入 laoshinihao 就能选到“老师你好”。",
        learned: "我发现，除了正确分词，候选词的排序也直接影响输入速度。",
        steps: ["准备词典", "切分拼音", "通过 IBus 显示候选词"],
        detail:
          "空格键选择首个候选词，数字键 1–3 选择对应候选词，回车保留原始拼音，Esc 取消输入。安装程序会向 IBus 注册引擎，并在安装缺失依赖前征求同意。",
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
    steps: ["Enter the starting grid", "Apply row and column rules", "Inspect the resulting grid"],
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
        steps: ["Saisir la grille", "Appliquer les règles", "Vérifier le résultat"],
        detail:
          "L’interface Python 3.12 utilise Unicode pour la grille et Colorama pour les couleurs du terminal. La grille initiale, la progression et le résultat me permettent de comparer la solution aux indices saisis.",
      },
      de: {
        summary: "Binärrätsel mit Zeilen- und Spaltenregeln lösen.",
        story:
          "In meinem Unicode-Raster erzwingen zwei benachbarte Nullen eine Eins im nächsten Feld. Ein neuer Wert kann erst eine Spalte und dann eine weitere Zeile lösen.",
        learned:
          "Ich lernte, jede Regel an einer Zeile zu testen, bevor sie das ganze Raster verändert.",
        steps: ["Raster eingeben", "Regeln anwenden", "Ergebnis prüfen"],
        detail:
          "Die Oberfläche nutzt Python 3.12, Unicode und Colorama für die Terminalfarben. Eingabe, Fortschrittsanzeige und Ergebnis bilden eigene Schritte, damit ich die Lösung mit den Vorgaben vergleichen kann.",
      },
      zh: {
        summary: "根据行列约束解二进制谜题。",
        story:
          "我用 Unicode 绘制可编辑的网格。连续两个 0 后面必须填 1。行中的一次推断可能解开一列，再带动其他行。",
        learned: "我学会了先在单行测试规则，避免错误推断扩散到整个网格。",
        steps: ["输入网格", "应用行列规则", "检查结果"],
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
      "Render a text interface",
      "Handle player and bot turns",
      "Check outcomes and track scores",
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
        steps: ["Dessiner le plateau", "Alterner les tours", "Calculer le score"],
        detail:
          "J’ai utilisé Java 21 et les séquences ANSI. La commande make run lance la collection. Au morpion on choisit X ou O, tandis que le chifoumi conserve le score d’une manche à l’autre.",
      },
      de: {
        summary: "Im Terminal Tic-Tac-Toe oder Schere, Stein, Papier gegen einen Bot spielen.",
        story:
          "Das Textbrett zeigt jeden Zug. Tic-Tac-Toe prüft Gewinnlinien und Unentschieden. Das zweite Spiel prüft Eingaben und zählt Punkte.",
        learned: "Ich lernte, erst nach einem gültigen Zug den Bot spielen zu lassen.",
        steps: ["Spielfeld zeichnen", "Züge abwechseln", "Punkte zählen"],
        detail:
          "Die Sammlung startet mit make run und verwendet Java 21 und ANSI-Formatierung. Bei Tic-Tac-Toe wählt man X oder O. Das zweite Spiel behält den Punktestand über mehrere Runden.",
      },
      zh: {
        summary: "在终端里和电脑玩井字棋或石头剪刀布。",
        story: "我用字符绘制棋盘，检查连线与平局。石头剪刀布则会验证玩家输入并累计每轮得分。",
        learned: "我学会了先验证落子，再切换回合，避免无效操作让电脑多走一步。",
        steps: ["绘制棋盘", "轮流操作", "统计得分"],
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
    duration: "7 months",
    category: "Games",
    start: "2025-01",
    end: "2026-07",
    skills: "Zig · raylib · GitHub Actions",
    summary:
      "A solo puzzle platformer built in Zig, from movement physics to cross-platform builds.",
    story:
      "I built a platformer in Zig with raylib. Jump timing and collision checks determine whether the player lands on a platform or falls past it. I added sound cues and scene transitions, then used GitHub Actions to build for Windows, Linux and macOS.",
    steps: [
      "Build the movement and collision systems",
      "Design levels and transitions",
      "Automate desktop builds",
    ],
    images: ["brainix.png", "brainix-plan.webp", "setup.webp"],
    captions: ["Brainix Runner gameplay", "Early puzzle design, scene sketches and gameplay flow"],
    video: "brainix.mp4",
    repo: "Brainix-Runner",
    detail:
      "Each successful push to the main branch produces playable builds. Players can download a binary directly. For local development I pinned Zig to 0.16.0 and used its build system to bring in raylib, so one command builds and launches the game.",
    translations: {
      fr: {
        summary: "Un jeu de plateforme et de réflexion en Zig et raylib.",
        story:
          "J’ai développé les sauts, les collisions et les transitions. Les effets sonores signalent les actions du personnage. GitHub Actions produit les versions Windows, Linux et macOS.",
        learned:
          "J’ai appris à régler les sauts dans les niveaux réels, où quelques pixels changent la sensation à l’atterrissage.",
        steps: ["Gérer les collisions", "Concevoir les niveaux", "Automatiser les builds"],
        detail:
          "Chaque mise à jour réussie de la branche principale produit des exécutables prêts à jouer. Pour le développement, j’ai fixé la version de Zig à 0.16.0. Son système de compilation intègre raylib et permet de lancer le jeu en une commande.",
      },
      de: {
        summary: "Ein Rätselplattformspiel mit Zig und raylib.",
        story:
          "Ich entwickelte Sprünge, Kollisionen und Szenenwechsel. Geräusche geben Rückmeldung zu Aktionen. GitHub Actions baut die Versionen für Windows, Linux und macOS.",
        learned:
          "Ich lernte, Sprünge im fertigen Level abzustimmen. Schon wenige Pixel beeinflussen die Landung.",
        steps: ["Kollisionen prüfen", "Level entwerfen", "Builds automatisieren"],
        detail:
          "Nach jedem erfolgreichen Push auf den Hauptbranch stehen fertige Programme bereit. Für die Entwicklung nutze ich Zig 0.16.0. Das Build-System bindet raylib ein, sodass ein Befehl das Spiel baut und startet.",
      },
      zh: {
        summary: "用 Zig 和 raylib 开发的解谜平台游戏。",
        story:
          "我实现了跳跃、碰撞、音效和场景切换，并通过 GitHub Actions 自动构建 Windows、Linux 和 macOS 版本。",
        learned: "我学会了在实际关卡中调整跳跃手感。落地判定相差几个像素就会影响体验。",
        steps: ["处理碰撞", "设计关卡", "自动构建"],
        detail:
          "主分支每次成功构建后都会生成可直接运行的版本。开发环境固定使用 Zig 0.16.0，通过构建系统引入 raylib，一条命令即可编译并启动游戏。",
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
    steps: ["Load puzzle presets", "Design the menu", "Connect the controls to the grid"],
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
        steps: ["Charger les grilles", "Créer le menu", "Relier les commandes"],
        detail:
          "Le projet utilise Zig 0.13. Je lance une partie avec zig build run ou j’exécute directement le binaire dans zig-out/bin pour tester le parcours du choix de difficulté à la grille.",
      },
      de: {
        summary: "Sudoku mit Levelauswahl und vorbereiteten Rätseln.",
        story:
          "Das Menü lädt ein JSON-Rätsel. Vorgaben bleiben fest, während die Zahlensteuerung freie Felder verändert.",
        learned:
          "Ich lernte, Rätseldaten und Darstellung zu trennen, damit neue Level keine Änderungen am Menü erfordern.",
        steps: ["Rätsel laden", "Menü gestalten", "Steuerung verbinden"],
        detail:
          "Das Spiel nutzt Zig 0.13. Mit zig build run starte ich einen Test. Über die ausführbare Datei in zig-out/bin kann ich den gesamten Ablauf von der Levelauswahl bis zum Raster prüfen.",
      },
      zh: {
        summary: "带选关菜单和预设题目的数独游戏。",
        story: "菜单从 JSON 加载题目，固定初始数字，玩家可通过数字按钮填写空格。",
        learned: "我学会了把题目数据与绘制逻辑分开，新增题目时无需修改菜单。",
        steps: ["加载题目", "设计菜单", "连接操作与网格"],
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
      "Compile and run a small Tiger program",
      "Traverse linked lists and sort arrays",
      "Check how signed values appear in the output",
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
        steps: ["Compiler un programme Tiger", "Trier des tableaux", "Tester les nombres négatifs"],
      },
      de: {
        summary: "Einen C++-Compiler mit Tiger-Programmen untersuchen.",
        story:
          "Im Team untersuchten wir den Weg von Tokens zum Syntaxbaum. Ich testete Listen und Sortierverfahren. Eine Zeichenumwandlung gab negative Werte als Satzzeichen aus.",
        learned: "Ich lernte, vor der Sortierung zuerst die Zahlenausgabe zu prüfen.",
        steps: ["Tiger-Programm kompilieren", "Arrays sortieren", "Negative Zahlen testen"],
      },
      zh: {
        summary: "通过 Tiger 程序研究 C++ 编译器前端。",
        story:
          "我们研究了如何把词法单元转换成语法树。我用链表和排序程序进行测试，发现负数被错误地转换成了标点符号。",
        learned: "我学会了在怀疑排序算法之前先检查数字输出逻辑。",
        steps: ["编译 Tiger 程序", "排序数组", "测试负数输出"],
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
    steps: ["Plan the navigation", "Build the project pages", "Publish on GitHub Pages"],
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
        steps: ["Organiser la navigation", "Créer les pages", "Publier sur GitHub Pages"],
        detail:
          "Le jeu alterne parcours et mini-jeux. La bande-annonce montre ce rythme et une page dédiée propose la version Windows. GitHub Pages publie le site depuis le dépôt.",
      },
      de: {
        summary: "Zweisprachige Website mit Trailer und Download für Treashunt.",
        story:
          "Ich erstellte Startseite, Download und Teamvorstellung. Besucher können das Spiel auf Französisch oder Englisch kennenlernen und die Windows-Version herunterladen.",
        learned: "Ich lernte, den Download auch ohne Umweg über den Trailer erreichbar zu machen.",
        steps: ["Navigation planen", "Seiten erstellen", "Auf GitHub Pages veröffentlichen"],
        detail:
          "Das Spiel wechselt zwischen Parkour und kurzen Minispielen. Der Trailer zeigt diesen Wechsel, die Windows-Version hat eine eigene Downloadseite. GitHub Pages stellt die Website direkt aus dem Repository bereit.",
      },
      zh: {
        summary: "Treashunt 的双语官网，提供预告片和游戏发行版。",
        story:
          "我制作了首页、下载页和团队介绍页。访客可以用法语或英语了解游戏，并下载 Windows 版本。",
        learned: "我学会了让看过预告片的访客能直接找到下载入口。",
        steps: ["规划导航", "制作页面", "发布到 GitHub Pages"],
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
    summary: "A Minecraft extension with custom resources, crafting recipes and animated entities.",
    story:
      "I used Forge to add a bow, armor sets and an animated Ren Archer. Registering an item makes it available to the game, while resource files tell the game how to display it and which ingredients players need to craft it. I grouped the items in their own inventory tab.",
    steps: ["Register blocks and items", "Add crafting recipes", "Package the Forge mod"],
    images: ["ren_zombie.png", "tab_equiments.png", "custom_cow.png"],
    repo: "Minecraft-Modding-IborenMod",
    detail:
      "The mod targets Minecraft 1.16.5 with Forge 36.2.34. I added custom ore, crafting recipes for the Ren and Ibo armor sets, and a dedicated creative inventory group so players can inspect the items before crafting them.",
    translations: {
      fr: {
        summary: "Un mod Minecraft avec équipements et personnages animés.",
        story:
          "Avec Forge, j’ai ajouté des armures, un arc et un archer animé. Un onglet rassemble les objets et les recettes définissent leur fabrication.",
        learned:
          "J’ai appris à suivre un objet de son enregistrement Java jusqu’à sa texture et sa recette.",
        steps: ["Enregistrer les objets", "Ajouter les recettes", "Assembler le mod"],
        detail:
          "Le mod cible Minecraft 1.16.5 avec Forge 36.2.34. J’ai ajouté un minerai, les recettes des armures Ren et Ibo et un groupe dans l’inventaire créatif pour examiner les objets avant de les fabriquer.",
      },
      de: {
        summary: "Eine Minecraft-Erweiterung mit Ausrüstung und Animationen.",
        story:
          "Mit Forge fügte ich Rüstungen, einen Bogen und einen animierten Bogenschützen hinzu. Ein eigener Reiter bündelt die Gegenstände und Rezepte regeln die Herstellung.",
        learned:
          "Ich lernte, fehlende Gegenstände von der Java-Registrierung bis zur Textur und zum Rezept zu verfolgen.",
        steps: ["Gegenstände registrieren", "Rezepte ergänzen", "Mod paketieren"],
        detail:
          "Die Mod läuft mit Minecraft 1.16.5 und Forge 36.2.34. Ich ergänzte ein Erz, Rezepte für Ren- und Ibo-Rüstungen und eine Gruppe im Kreativinventar, in der sich die Gegenstände vorab ansehen lassen.",
      },
      zh: {
        summary: "加入装备和动画角色的 Minecraft 模组。",
        story:
          "我用 Forge 加入盔甲、弓和带动画的弓箭手。物品集中在单独的标签页中，合成配方决定制作方式。",
        learned: "我学会了从 Java 注册逻辑一路排查到贴图与合成配方。",
        steps: ["注册物品", "添加配方", "打包模组"],
        detail:
          "模组面向 Minecraft 1.16.5 和 Forge 36.2.34。我加入了自定义矿石、Ren 和 Ibo 盔甲配方，以及用于预览物品的创造模式分组。",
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
      "Lay out the forest paths and landmarks on the island.",
      "Build a route through the snowy mountain pass.",
      "Keep inventory icons in sync with each trade.",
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
        steps: ["Tracer les chemins en forêt", "Créer le col enneigé", "Synchroniser les échanges"],
      },
      de: {
        summary: "Ein Abenteuer durch Wald und Gebirge von einem Viererteam.",
        story:
          "Ich gestaltete Waldwege, Bergpassagen und die Inventaranzeige. Beim Tausch mit Dorfbewohnern müssen sich Gegenstände und Symbole gemeinsam ändern.",
        learned:
          "Ich lernte, Entfernen, Hinzufügen und Aktualisieren der Symbole als einen Vorgang zu behandeln.",
        steps: ["Waldwege anlegen", "Bergpass gestalten", "Inventar synchronisieren"],
      },
      zh: {
        summary: "四人合作开发的森林与山地冒险游戏。",
        story:
          "我参与设计了森林路线、山地关卡和背包界面。与村民交易时，物品和对应图标必须同步更新。",
        learned: "我学会了把移除旧物品、添加新物品和刷新图标视为一次操作。",
        steps: ["规划森林路线", "搭建雪山关卡", "同步背包物品"],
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
      "Tokenize quoted and unquoted words.",
      "Parse the pipeline into a syntax tree.",
      "Connect the processes and collect their exit status.",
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
        steps: ["Décomposer la commande", "Construire l’arbre syntaxique", "Relier les processus"],
      },
      de: {
        summary: "Eine Unix-Shell mit Pipes und Umleitungen.",
        story:
          "In unserer Shell bleibt ein senkrechter Strich in Anführungszeichen Text. Sonst verbindet er Prozesse. Der Parser erkennt den Unterschied vor der Ausführung.",
        learned:
          "Ich lernte, dass ein offenes Schreibende den Leser einer Pipe unbegrenzt warten lassen kann.",
        steps: ["Befehl zerlegen", "Syntaxbaum aufbauen", "Prozesse verbinden"],
      },
      zh: {
        summary: "支持管道和重定向的 Unix Shell。",
        story:
          "在我们的 Shell 中，引号内的竖线是文本，引号外的竖线连接进程。解析器识别含义后，再连接对应的文件描述符。",
        learned: "我学会了关闭不用的管道端，否则读进程可能一直等不到文件结束。",
        steps: ["拆分命令", "构建语法树", "连接进程"],
      },
    },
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
      "Parse variables, targets and recipes.",
      "Visit prerequisites before their targets.",
      "Use the new binary to check the build again.",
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
        steps: ["Analyser le fichier", "Parcourir les dépendances", "Tester la reconstruction"],
      },
      de: {
        summary: "Ein Build-Werkzeug, das sich selbst bauen kann.",
        story:
          "Minimake besucht zuerst die Abhängigkeiten und vergleicht Zeitstempel. Eine Kopie des Programms baut das Original anhand des Minimakefile neu.",
        learned:
          "Ich lernte, unnötige Arbeit durch einen zweiten Lauf ohne Änderungen zu erkennen.",
        steps: ["Datei einlesen", "Abhängigkeiten auflösen", "Selbstbau testen"],
      },
      zh: {
        summary: "能够编译自身的构建工具。",
        story:
          "Minimake 先遍历依赖，再比较时间戳。构建自身时，由程序副本读取 Minimakefile 并重新生成原程序。",
        learned: "我学会了通过不改动源码的第二次构建来发现多余的编译步骤。",
        steps: ["解析文件", "遍历依赖", "测试自构建"],
      },
    },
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
      "Map regions and align each allocation.",
      "Track free space and preserve data when resizing.",
      "Check the four exported functions.",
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
        steps: ["Aligner les blocs", "Suivre les zones libres", "Vérifier les symboles exportés"],
      },
      de: {
        summary: "Eine Bibliothek zur Speicherverwaltung in C.",
        story:
          "Der Allokator teilt Linux-Speicherbereiche in Blöcke. Größe und Belegungsstatus zeigen, welche Blöcke wiederverwendbar sind.",
        learned:
          "Ich lernte, bei der Größenberechnung auch Ausrichtung und Verwaltungsdaten einzubeziehen.",
        steps: ["Blöcke ausrichten", "Freien Speicher erfassen", "Exporte prüfen"],
      },
      zh: {
        summary: "用 C 分配和复用内存的动态库。",
        story: "分配器向 Linux 申请内存区域并划分为块，记录大小和占用情况，以便复用已释放的空间。",
        learned: "我学会了在计算空间需求时同时考虑数据、对齐和元数据。",
        steps: ["对齐内存块", "跟踪空闲空间", "检查导出函数"],
      },
    },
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
      "Accept a connection and read the request.",
      "Parse the method, path and headers.",
      "Send a response with the correct status and body length.",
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
        steps: ["Lire la requête", "Analyser les en-têtes", "Envoyer la réponse"],
      },
      de: {
        summary: "Ein HTTP-Server für statische Dateien.",
        story:
          "Der Server liest die Anfrage über TCP und sucht die Datei im Webverzeichnis. GET liefert Header und Inhalt, HEAD nur die Header.",
        learned: "Ich lernte, die Header unabhängig vom Inhalt der Antwort zu testen.",
        steps: ["Anfrage lesen", "Header auswerten", "Antwort senden"],
      },
      zh: {
        summary: "提供静态文件的 HTTP 服务器。",
        story:
          "服务器从 TCP 连接读取请求，在网站根目录下定位文件。GET 返回响应头和内容，HEAD 只返回响应头。",
        learned: "我学会了单独测试响应头，确保 HEAD 与 GET 描述同一个文件。",
        steps: ["读取请求", "解析请求头", "发送响应"],
      },
    },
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
      "Store user accounts and roles.",
      "Authenticate requests with JSON Web Tokens.",
      "Create, read, rename and delete files and folders.",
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
        steps: ["Gérer les comptes", "Valider les jetons JWT", "Gérer les fichiers"],
      },
      de: {
        summary: "CityTrip, ein Reiseprototyp mit Buchungsablauf und Java-API.",
        story:
          "Unser Prototyp führt von der Zielwahl bis zur Bestätigung. Die Quarkus-API speichert Konten in PostgreSQL und Dateien auf der Festplatte. Sie prüft die Rechte bei jeder Anfrage.",
        learned:
          "Ich lernte, die Identität eines Nutzers von seinen Zugriffsrechten zu unterscheiden.",
        steps: ["Konten verwalten", "JWT prüfen", "Dateien verwalten"],
      },
      zh: {
        summary: "CityTrip 旅行预订原型与 Java API。",
        story:
          "我们的原型从选择目的地一直到确认预订。Quarkus API 将账户保存在 PostgreSQL 中，文件存放在磁盘上，并逐次检查请求权限。",
        learned: "我学会了区分身份验证和授权。登录成功并不代表用户可以执行所有操作。",
        steps: ["管理账户", "验证 JWT", "管理文件"],
      },
    },
  },
];
