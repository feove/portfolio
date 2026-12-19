const chatCopy = {
  title: ["Ask me anything", "Posez-moi une question", "Frag mich", "问问我"],
  button: ["Ask me anything", "Me poser une question", "Frag mich", "问问我"],
  intro: [
    "My AI assistant answers in my voice using my CV and project notes. I don’t see this chat. Want to reach me directly?",
    "Mon assistant IA répond en mon nom à partir de mon CV et de mes projets. Je ne vois pas vos messages. Pour me joindre directement :",
    "Mein KI-Assistent antwortet in meinem Namen anhand meines Lebenslaufs und meiner Projekte. Ich sehe diesen Chat nicht. Du erreichst mich direkt per E-Mail.",
    "这是我的 AI 助手，会根据我的简历和项目资料，以我的口吻回答。我看不到这些消息。想直接联系我？"
  ],
  hello: [
    "Hi! I’m Léo’s AI assistant. What would you like to know about my work?",
    "Bonjour ! Je suis l’assistant IA de Léo. Que voulez-vous savoir sur mon parcours ?",
    "Hallo! Ich bin Léos KI-Assistent. Was möchtest du über meine Arbeit wissen?",
    "你好！我是 Léo 的 AI 助手。你想了解我的哪些经历？"
  ],
  reset: ["Reset", "Effacer", "Neustart", "清空"],
  send: ["Send question", "Envoyer", "Senden", "发送"],
  input: ["Ask about my work…", "Une question sur mon parcours…", "Frag mich nach meiner Arbeit…", "想了解我的工作吗？"],
  collapse: ["Collapse projects", "Replier les projets", "Projekte einklappen", "收起项目"],
  expand: ["Show projects", "Afficher les projets", "Projekte anzeigen", "展开项目"],
  un: ["What do you do at the UN?", "Que fais-tu à l’ONU ?", "Was machst du bei der UN?", "你在联合国做什么？"],
  goal: ["When are you available?", "Quand es-tu disponible ?", "Wann bist du verfügbar?", "你什么时候能入职？"],
  sendix: ["Why did you build Sendix?", "Pourquoi avoir créé Sendix ?", "Warum hast du Sendix entwickelt?", "为什么开发 Sendix？"],
  ai: ["Why AI and graphs?", "Pourquoi l’IA et les graphes ?", "Warum KI und Graphen?", "为什么选择人工智能与图算法？"],
  next: ["What did you learn?", "Qu’as-tu appris ?", "Was hast du gelernt?", "你学到了什么？"],
  stack: ["Which tools did you use?", "Quels outils as-tu utilisés ?", "Welche Tools hast du benutzt?", "用了哪些工具？"],
  more: ["Tell me more", "En savoir plus", "Mehr dazu", "详细介绍一下"],
  unknown: [
    "I don’t have that detail in my portfolio. Try asking about a project, my studies or my internship, or email me directly.",
    "Mon portfolio ne précise pas ce point. Essayez une question sur mes projets, mes études ou mon stage, ou écrivez-moi directement.",
    "Dazu steht nichts in meinem Portfolio. Frag mich nach meinen Projekten, meinem Studium oder meinem Praktikum, oder schreib mir eine E-Mail.",
    "我的资料里没有这方面的信息。你可以问我项目、学业或实习经历，也可以直接给我发邮件。"
  ],
  availability: [
    "I’m looking for a six-month final-year internship abroad starting in January 2028. I’m especially interested in China and roles involving backend systems, AI or graph algorithms.",
    "Je recherche un stage de fin d’études de six mois à l’étranger à partir de janvier 2028. La Chine m’intéresse particulièrement, ainsi que le backend, l’IA et les graphes.",
    "Ab Januar 2028 suche ich ein sechsmonatiges Abschlusspraktikum im Ausland, besonders in China. Mich interessieren Backend-Systeme, KI und Graphalgorithmen.",
    "我计划从 2028 年 1 月起在海外进行为期六个月的毕业实习，尤其想去中国，从事后端开发、人工智能或图算法相关工作。"
  ],
  motivation: [
    "I like turning everyday problems into models I can test. In NeuroTraffic, I treat junctions as nodes and roads as edges. I want to see if changing light timings can cut queues without moving the jam to the next street.",
    "J’aime transformer un problème quotidien en modèle à tester. Dans NeuroTraffic, les carrefours sont des sommets et les routes des arcs. Je veux réduire les files aux feux sans déplacer le bouchon dans la rue voisine.",
    "Ich mag Modelle, mit denen ich Alltagsprobleme testen kann. In NeuroTraffic sind Kreuzungen Knoten und Straßen Kanten. Ich will die Wartezeit an Ampeln verkürzen, ohne den Stau zu verlagern.",
    "我喜欢把日常问题变成可以验证的模型。在 NeuroTraffic 中，我把路口看作节点、道路看作边，研究能否通过调整信号灯来减少排队，又不把拥堵转移到下一条街。"
  ],
  skills: [
    "I use Java and Spring Boot for backend services, Python for AI and language tools, and C, C++ and Zig for systems and games. I also work with React, PostgreSQL, Docker and Linux.",
    "J’utilise Java et Spring Boot pour le backend, Python pour l’IA et les outils linguistiques, et C, C++ et Zig pour les systèmes et les jeux. Je travaille aussi avec React, PostgreSQL, Docker et Linux.",
    "Für Backends nutze ich Java und Spring Boot, für KI und Sprachwerkzeuge Python, für Systeme und Spiele C, C++ und Zig. Dazu kommen React, PostgreSQL, Docker und Linux.",
    "我用 Java 和 Spring Boot 开发后端，用 Python 做人工智能和语言工具，用 C、C++ 和 Zig 开发系统和游戏，也使用 React、PostgreSQL、Docker 和 Linux。"
  ],
  spoken: [
    "French is my native language. My English is B2–C1 and I use it every day at the UN. I also speak German at A2 and Mandarin at A1.",
    "Le français est ma langue maternelle. J’utilise l’anglais (B2–C1) au quotidien à l’ONU. J’ai aussi un niveau A2 en allemand et A1 en mandarin.",
    "Französisch ist meine Muttersprache. Englisch (B2–C1) nutze ich täglich bei der UN. Ich spreche auch Deutsch (A2) und Mandarin (A1).",
    "我的母语是法语，英语水平为 B2–C1，在联合国每天都用英语工作。我的德语是 A2，普通话是 A1。"
  ],
  projects: [
    "I’ve built Sendix for sharing files, Linux-Hantype for typing Chinese offline and Brainix Runner for practicing game physics. I’m now developing NeuroTraffic. Which one interests you?",
    "J’ai créé Sendix pour partager des fichiers, Linux-Hantype pour saisir du chinois hors ligne et Brainix Runner pour explorer la physique des jeux. Je développe NeuroTraffic. Lequel vous intéresse ?",
    "Ich habe Sendix für Dateiübertragung, Linux-Hantype für chinesische Texteingabe und Brainix Runner für Spielphysik entwickelt. Jetzt arbeite ich an NeuroTraffic. Was interessiert dich?",
    "我开发了用于传输文件的 Sendix、离线中文输入法 Linux-Hantype 和平台游戏 Brainix Runner。目前我在开发 NeuroTraffic。你对哪个感兴趣？"
  ],
  based: [
    "I’m French and currently based in Bangkok for my United Nations internship. I study at EPITA Lyon and spent an exchange semester in Dublin.",
    "Je suis français et je vis à Bangkok pour mon stage à l’ONU. J’étudie à l’EPITA Lyon et j’ai fait un semestre à Dublin.",
    "Ich bin Franzose und lebe für mein UN-Praktikum in Bangkok. Ich studiere an der EPITA Lyon und war ein Semester in Dublin.",
    "我来自法国，目前在曼谷的联合国机构实习。我在里昂的 EPITA 就读，也曾在都柏林交换学习。"
  ]
};

function chatText(key) {
  return chatCopy[key][languages.indexOf(lang)];
}

const topics = {
  intro: "who is leo|who is leo sibour|who are you|what do you do|introduce yourself|tell me about yourself|about you|background|qui es tu|presente toi|wer bist du|你是谁|自我介绍",
  availability: "when can you start|work abroad|international internship|internship abroad|internship are you looking for|when are you available|start date|availability|hire|recruit|looking for|next internship|job|china|2028|disponible|disponibilite|recherche|embaucher|chine|verfugbar|abschlusspraktikum|中国|入职|求职",
  un: "un|united nations|internship|intern|team|experience|work experience|working on at the un|un internship|spring boot migration|onu|nations unies|stage|praktikum|vereinte nationen|联合国|实习|团队",
  school: "study|studies|studied|studying|degree|education|epita|major|university|school|scia|sciag|etudies|etudes|formation|specialisation|studium|universitat|studierst|大学|学业|专业|学习",
  dublin: "erasmus|dublin|dorset|ireland|exchange semester|irlande|echange|irland|都柏林|交换",
  work: "chaussea|windev|valleroy",
  skills: "programming languages|programming|stack|skills|tools|tech|technologies|code in|python|java|zig|linux|c++|c#|backend|competences|langages|outils|programmierung|kenntnisse|编程|技术|技能",
  spoken: "languages|speak|spoken|fluent|mandarin|french|english|german|langues|parles|anglais|francais|sprachen|sprichst|语言|英语|法语|中文",
  projects: "project|projects|portfolio|built|games|favorite project|favourite project|projets|jeux|projekte|spiele|项目|游戏",
  motivation: "ai|graphs|graph algorithms|artificial intelligence|machine learning|motivation|ia|graphes|ki|graphen|人工智能|图算法",
  based: "based|where are you based|where do you live|location|live|bangkok|thailand|nationality|where are you from|habites|ou es tu|origine|wohnst|herkunft|哪里|住在|曼谷",
  contact: "contact|email|mail|reach you|message|get in touch|contacter|kontakt|联系|邮箱",
  github: "github|repositories|repos|source code|源码",
  linkedin: "linkedin",
  cv: "cv|resume|lebenslauf|简历"
};

const projectAliases = {
  "42sh": "shell|unix shell|posix|interpreteur de commandes",
  "Linux-Hantype": "hantype|linuxhan|pinyin|ibus|chinese input|输入法|拼音",
  "Brainix Runner": "brainix|platformer|raylib",
  "Zig Sudoku": "sudoku|数独",
  "Tiger Compiler": "tiger|tigrou|compiler|compilateur|编译器",
  "Binary Puzzle Solver": "binary puzzle|binarypuzzle",
  "Java Terminal Games": "terminal games|tic tac toe|shifumi",
  "Iboren Mod": "minecraft|forge",
  "Treashunt": "treasure hunt|treashunta",
  "NeuroTraffic": "neuro traffic|traffic lights|交通",
  "Sendix": "file sharing|qr code|share files|文件传输"
};

const followUps = {
  next: "learn|learned|lesson|takeaway|challenge|appris|difficulte|gelernt|学到|收获",
  stack: "tech|stack|tech stack|tools|technology|built with|language|languages|outils|langages|technologies|technik|技术|工具",
  more: "more|details|how|how does it work|plus|comment|mehr|funktioniert|详细|怎么",
  team: "team|alone|people|solo|equipe|personnes|gruppe|团队|几人",
  github: "github|source code|repository|repo|源码"
};

function normalizeQuestion(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^\p{L}\p{N}+#]+/gu, " ").trim();
}

function matchTopic(query, candidates) {
  let best;
  let score = 0;
  for (const [key, phrases] of Object.entries(candidates)) {
    for (const phrase of phrases.split("|")) {
      const word = normalizeQuestion(phrase);
      const found = /\p{Script=Han}/u.test(word)
        ? query.includes(word)
        : (" " + query + " ").includes(" " + word + " ");
      if (found && word.length > score) {
        best = key;
        score = word.length;
      }
    }
  }
  return best;
}

const commonWords = new Set(
  "the you your and about are for did have that this those what which when how where does there work like use used why can could would who tell with from any project projects other something more want than some one les des avec pour qui quoi sur ton tes projet dans que comment und wie was der die das ist mit sie dein".split(" ")
);

function terms(text) {
  const words = normalizeQuestion(text).match(/[a-z0-9+#]{3,}|[\p{Script=Han}]+/gu) || [];
  return new Set(words.filter(w => !commonWords.has(w)).flatMap(word => {
    if (!/\p{Script=Han}/u.test(word)) return [word];
    return Array.from(word.slice(1), (_, i) => word.slice(i, i + 2));
  }));
}

function buildIndex() {
  const documents = projects.map(item => {
    const p = localProject(item);
    return {
      title: p.title,
      words: terms([p.title, p.skills, p.summary, p.story, p.detail, p.learned, ...p.steps].join(" "))
    };
  });
  const frequencies = new Map();
  for (const {words} of documents) {
    for (const word of words) frequencies.set(word, (frequencies.get(word) || 0) + 1);
  }
  return query => {
    const tokens = terms(query);
    const matches = documents.map(({words, title}) => {
      let score = 0;
      for (const token of tokens) {
        if (words.has(token)) score += Math.log(documents.length / frequencies.get(token));
      }
      return {title, score};
    }).sort((a, b) => b.score - a.score);
    return matches[0].score > 4.1 && matches[0].score - matches[1].score > 1.4
      ? matches[0].title : null;
  };
}

let findProject;
const projectNames = Object.fromEntries(projects.map(({title}) => [
  title, [title, projectAliases[title]].filter(Boolean).join("|")
]));

let lastProject;
const conversation = get("#messages");
const question = get("#question input");
const prompts = get("#suggestions");

function answerQuestion(text, hint, code) {
  const tr = key => messages[key][code];
  const chatText = key => chatCopy[key][languages.indexOf(code)];
  const query = normalizeQuestion(text);
  const direct = matchTopic(query, projectNames);
  const follow = ["next", "more", "stack"].includes(hint) ? hint : matchTopic(query, followUps);
  let key = ["next", "more", "stack"].includes(hint) ? null : hint || matchTopic(query, topics);
  if (/programming languages|langages de programmation|programmiersprachen|编程语言/.test(query)) key = "skills";
  if (/speak|spoken|parles|sprichst/.test(query) && !/programm/.test(query)) key = "spoken";
  if (/internship at|at the un|at un|in bangkok|nations unies|联合国/.test(query)) key = "un";
  if (/next internship|looking for|available|2028|disponible|verfugbar|中国/.test(query)) key = "availability";

  const current = /current project|working on now|currently building|projet actuel|aktuelle[sr]? projekt|正在开发/.test(query);
  const related = !key || key === "projects" ? findProject(query) : null;
  const continuation = follow && (
    !key ||
    (key === "skills" && follow === "stack" && !/your|vos|tes|deine/.test(query)) ||
    (key === "un" && follow === "team" && !/intern|united nations|bangkok/.test(query)) ||
    (key === "github" && /its|it|that|this|son|sein|它/.test(query))
  );
  const name = direct || (current ? "NeuroTraffic" : related);
  lastProject = name || (continuation ? lastProject : null);
  if (lastProject) {
    const item = projects.find(p => p.title === lastProject);
    const project = { ...item, ...item.translations[code] };
    if (follow === "next") return project.learned;
    if (follow === "stack") return project.title + " · " + project.skills;
    if (follow === "team") return tr("team") + " · " + project.team;
    if (follow === "github" && project.repo) return "https://github.com/feove/" + project.repo;
    if (follow === "github" && project.restricted) return tr("private");
    if ((!name || /how does|details|more about|fonctionne|funktioniert|详细/.test(query)) && project.detail) return project.detail;
    return project.story;
  }

  if (/^(hi|hello|hey|bonjour|salut|hallo|你好)$/.test(query)) return chatText("hello");
  const facts = {
    intro: tr("intro") + " " + tr("location"),
    un: tr("un") + " · " + tr("unStory"),
    school: tr("epita") + " · " + tr("epitaStory"),
    dublin: tr("dorset") + " · " + tr("dorsetStory"),
    work: tr("chaussea") + " · " + tr("chausseaStory"),
    contact: "leo.sibour@outlook.com",
    github: "https://github.com/feove",
    linkedin: get('nav [aria-label="LinkedIn"]').href,
    cv: options.find(([id]) => id === code)[2]
  };
  return facts[key] || chatText(key || "unknown");
}

let chatVersion = 0;
let pending = false;

function bubble(text, sender) {
  const row = document.createElement("div");
  row.className = sender;
  row.textContent = text;
  conversation.append(row);
  conversation.scrollTop = conversation.scrollHeight;
  return row;
}

function showSuggestions() {
  const keys = lastProject ? ["next", "stack", "more"] : ["un", "goal", "sendix", "ai"];
  prompts.replaceChildren();
  if (replyLanguage === "es") {
    const questions = lastProject
      ? ["¿Qué tecnologías usaste?", "¿Trabajaste en equipo?"]
      : ["¿Qué haces en la ONU?", "¿Cuándo estás disponible?", "¿Qué es Sendix?", "¿Dónde estudias?"];
    for (const text of questions) {
      const choice = document.createElement("button");
      choice.textContent = text;
      choice.onclick = () => ask(text);
      prompts.append(choice);
    }
    return;
  }
  for (const key of keys) {
    const choice = document.createElement("button");
    choice.textContent = chatText(key);
    choice.onclick = () => ask(choice.textContent, key);
    prompts.append(choice);
  }
}

async function ask(text, hint) {
  if (!text.trim() || pending) return;
  const version = chatVersion;
  const intent = { goal: "availability", un: "un", ai: "motivation" }[hint];
  const fact = quickAnswer(text, intent || (hint === "sendix" ? null : hint));
  pending = true;
  question.value = "";
  bubble(text, "visitor");
  const response = bubble("", "reply typing");
  response.setAttribute("aria-label", controlText("typing"));
  response.innerHTML = "<i></i><i></i><i></i>";
  get("#question button").disabled = true;
  prompts.inert = true;
  const isLink = options.some(([, , file]) => file === fact) ||
    /^https:\/\/(github.com|www.linkedin.com)\//.test(fact) || fact === "leo.sibour@outlook.com";
  const delay = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 640;
  const [result] = await Promise.all([
    isLink ? fact : respond(text, fact),
    new Promise(resolve => setTimeout(resolve, delay))
  ]);
  if (version !== chatVersion) return;
  response.classList.remove("typing");
  response.removeAttribute("aria-label");
  get("#question button").disabled = false;
  if (isLink) {
    const link = document.createElement("a");
    link.href = result.includes("@") ? "mailto:" + result : result;
    link.textContent = result.endsWith(".pdf") ? "CV ↗" : decodeURI(result);
    const cv = options.find(([, , file]) => file === result);
    if (cv) {
      link.href = "#cv-" + cv[0];
      link.dataset.cv = cv[0];
    } else {
      link.target = "_blank";
      link.rel = "noopener";
    }
    response.replaceChildren(link);
  } else {
    response.textContent = result.generated || result;
    if (result.generated) {
      const label = document.createElement("small");
      label.textContent = controlText("generated");
      response.append(label);
    }
  }
  pending = false;
  prompts.inert = false;
  showSuggestions();
  conversation.scrollTop = conversation.scrollHeight;
}

function resetChat() {
  chatVersion++;
  if (job) releaseModel();
  get("#question button").disabled = false;
  replyLanguage = null;
  lastProject = null;
  pending = false;
  prompts.inert = false;
  question.value = "";
  conversation.replaceChildren();
  bubble(chatText("hello"), "reply");
  showSuggestions();
}

function setupChat() {
  displayModel();
  findProject = buildIndex();
  get(".chat-link span").textContent = chatText("button");
  get("#chat-title").textContent = chatText("title");
  get(".chat-intro p").textContent = chatText("intro");
  get("#reset-chat span").textContent = chatText("reset");
  get("#question button").setAttribute("aria-label", chatText("send"));
  question.placeholder = chatText("input");
  question.setAttribute("aria-label", question.placeholder);
  conversation.setAttribute("aria-label", chatText("title"));
  resetChat();
}

get("#reset-chat").onclick = resetChat;
get("#question").onsubmit = event => {
  event.preventDefault();
  ask(question.value.trim());
};
