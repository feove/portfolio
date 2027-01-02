const assistantLabels = {
  idle: ["Load local AI", "Charger l’IA locale", "Lokale KI laden", "加载本地模型"],
  loading: ["Cancel", "Annuler", "Abbrechen", "取消"],
  ready: ["Unload AI", "Décharger l’IA", "KI entladen", "卸载模型"],
  failed: ["Retry", "Réessayer", "Erneut versuchen", "重试"],
  note: ["Optional · Qwen 0.5B · ~540 MB", "Facultatif · Qwen 0.5B · ~540 Mo", "Optional · Qwen 0.5B · ~540 MB", "可选 · Qwen 0.5B · 约 540 MB"],
  active: ["Multilingual AI on this device", "IA multilingue locale", "Lokale mehrsprachige KI aktiv", "多语言模型已就绪"],
  error: ["Local model unavailable. Quick replies still work.", "Modèle indisponible. Réponses rapides actives.", "Modell nicht verfügbar. Kurzantworten aktiv.", "模型不可用，仍可使用快速回复。"],
  generated: ["AI answer · Check details against the CV", "Réponse IA · À vérifier dans le CV", "KI-Antwort · Mit dem Lebenslauf abgleichen", "AI 生成 · 请对照简历核实"],
  typing: ["Typing…", "En train d’écrire…", "Schreibt…", "正在输入…"]
};

const identities = {
  en: "I’m Léo’s AI assistant, not Léo himself. I can answer from his CV and projects. To speak with him directly, email leo.sibour@outlook.com.",
  es: "Soy el asistente de IA de Léo, no el propio Léo. Puedo responder sobre su trayectoria y sus proyectos. Puedes escribirle a leo.sibour@outlook.com.",
  fr: "Je suis l’assistant IA de Léo, pas Léo lui-même. Je peux parler de son parcours et de ses projets. Pour lui écrire directement, utilise leo.sibour@outlook.com.",
  de: "Ich bin Léos KI-Assistent, nicht Léo selbst. Ich beantworte Fragen zu seinem Lebenslauf und seinen Projekten. Du erreichst ihn unter leo.sibour@outlook.com.",
  zh: "我是 Léo 的 AI 助手，不是他本人。我可以介绍他的经历和项目。你可以直接发邮件至 leo.sibour@outlook.com。",
  it: "Sono l’assistente IA di Léo, non Léo in persona. Puoi scrivergli a leo.sibour@outlook.com.",
  pt: "Sou o assistente de IA do Léo, não o próprio Léo. Para falar com ele, escreva para leo.sibour@outlook.com.",
  ja: "私は Léo 本人ではなく、彼の AI アシスタントです。本人への連絡先は leo.sibour@outlook.com です。",
  ru: "Я ИИ-помощник Лео, а не сам Лео. Ему можно написать на leo.sibour@outlook.com."
};

const speech = {
  es: /[¿¡ñ]|\b(hola|eres|quien|cual|cuentame|que es|que haces|cuales|que lenguajes|que tecnologias|que tipo|que sabes|que tal|de donde|trabajas|trabajaste|estudias|estudiaste|proyectos?|practicas|idiomas|hablas|espanol|donde|puedes|tienes|aprendiste|como|haces|cuando|disponibilidad|tu experiencia|gracias|realmente|te llamas|tecnologias|programacion|por que|quieres|tu nombre|sobre ti)\b/,
  fr: /\b(bonjour|salut|vous|es tu|tu es|est ce|qui|quoi|projets?|etudies|ton|tes|parle|pourquoi|quand|francais|comment|stage|travail|travailles|tu fais)\b/,
  de: /\b(bist|wer|hallo|wie|du|deine|was|welche|erzahl|uber|studierst|kannst|sprichst|praktikum|wann)\b/,
  pt: /\b(voce|ola|quem|projetos|portugues)\b/,
  it: /\b(sei|ciao|chi|progetti|italiano)\b/,
  en: /\b(are|who|what|where|which|do you|you|hi|hello|your|tell|explain|why|when|how|can|is this)\b/
};

function questionLanguage(text) {
  if (/[ぁ-ヿ]/u.test(text)) return "ja";
  if (/\p{Script=Han}/u.test(text)) return "zh";
  if (/[а-яё]/i.test(text)) return "ru";
  if (/[¿¡ñ]/i.test(text)) return "es";
  const q = normalizeQuestion(text);
  if (/\b(voce|onde|nacionalidade|quais|obrigado|portugues)\b/.test(q)) return "pt";
  if (/\b(dove|lavori|studi|parlami|ciao|italiano|progetti)\b/.test(q)) return "it";
  return Object.keys(speech).find(code => speech[code].test(q)) || null;
}

function identityQuestion(text) {
  const q = normalizeQuestion(text);
  if (/^(hola |hi |hello |salut |bonjour |hallo )?(who are you|quien eres|qui es tu|qui etes vous|wer bist du|chi sei|quem e voce|кто ты|你是谁|あなたは誰ですか)$/.test(q)) return true;
  return /\b(are you (really |actually |the real )?(leo|a bot|a robot|an ai|human|real)|is this (really )?leo|who am i talking to|eres (realmente |el verdadero )?(leo|una ia|un bot|humano)|es tu (vraiment )?leo|tu es (vraiment )?leo|etes vous leo|bist du (wirklich )?leo|sei (davvero )?leo|voce e (o )?leo|ты лео)\b|你是(真的|真正的)?\s*(leo|里奥|本人|机器人)|leo本人|leoですか/i.test(q);
}

const studies = {
  it: [/\b(studi|universita|formazione)\b/, "Studio informatica all’EPITA di Lione, con una specializzazione in intelligenza artificiale e algoritmi sui grafi. Ho anche studiato a Dublino."],
  pt: [/\b(estuda|estudas|universidade|formacao)\b/, "Estudo informática na EPITA em Lyon, com foco em inteligência artificial e algoritmos de grafos. Também estudei em Dublin."],
  ru: [/учишься|учитесь|университет/, "Я учусь в EPITA в Лионе. Моя специализация — искусственный интеллект и алгоритмы на графах. Я также учился в Дублине."],
  ja: [/大学|専攻|学校/, "リヨンのEPITAでAIとグラフアルゴリズムを専攻しています。ダブリンでも学びました。"]
};

const spanishProjects = {
  "Toodix": "Creé Toodix para gestionar tareas con el teclado desde la terminal de Linux. Muestra las tareas pendientes y completadas en dos columnas y las guarda en un único archivo Markdown.",
  "Sendix": "Creé Sendix para pasar archivos, imágenes y código del móvil al ordenador sin enviármelos por correo. Se pueden conectar los dispositivos con un código QR o un patrón de puntos.",
  "Linux-Hantype": "Creé Linux-Hantype para escribir chino sin conexión en Linux. Divide el pinyin en sílabas y muestra sugerencias mediante IBus.",
  "Brainix Runner": "Desarrollé un juego de plataformas en Zig con raylib. Programé los saltos y las colisiones, y automaticé las versiones para Linux, Windows y macOS.",
  "NeuroTraffic": "Estoy desarrollando un simulador de tráfico para comparar semáforos fijos y adaptativos. Uso grafos para representar las carreteras y mido las colas y los tiempos de espera.",
  "Treashunt": "Trabajé en un equipo de cuatro personas en un juego de aventuras en Unity. Diseñé rutas por el bosque y la montaña y trabajé en el inventario.",
  "Zig Sudoku": "Desarrollé un sudoku en Zig que carga los tableros desde archivos JSON y protege las pistas iniciales.",
  "Tiger Compiler": "Estudié cómo transformar código en árboles de sintaxis y probé programas Tiger con listas y ordenación de tablas.",
  "42sh": "Con tres compañeros desarrollé un intérprete de comandos en C con tuberías y redirecciones.",
  "Minimake": "Creé una herramienta en C que recorre dependencias y compara fechas de modificación para decidir qué recompilar.",
  "Malloc": "Implementé un asignador de memoria en C que reutiliza bloques libres en Linux.",
  "HTTPD": "Construí un servidor HTTP en C que procesa peticiones GET y HEAD a través de conexiones TCP.",
  "Ping": "Trabajé en una API con Java, Quarkus y PostgreSQL para gestionar usuarios, permisos y archivos.",
  "Iboren Website": "Creé la web bilingüe de Treashunt con el tráiler, la descarga y la presentación del equipo.",
  "Iboren Mod": "Añadí objetos, armaduras y recetas a Minecraft con Java y Forge. El mod está disponible en CurseForge.",
  "Binary Puzzle Solver": "Programé en Python un solucionador de puzles binarios que aplica reglas por filas y columnas.",
  "Java Terminal Games": "Implementé el tres en raya y piedra, papel o tijera en Java para la terminal."
};

function spanishAnswer(text) {
  const q = normalizeQuestion(text);
  const name = matchTopic(q, projectNames);
  const previous = lastProject;
  lastProject = name;
  if (name || (previous && /aprendiste|tecnologias|mas detalles|herramientas|equipo|personas|lenguajes/.test(q))) {
    lastProject = name || previous;
    const project = projects.find(p => p.title === lastProject);
    if (/tecnologias|herramientas|lenguajes/.test(q)) return "Usé " + project.skills + ".";
    if (/equipo|personas/.test(q)) return project.team === 1 ? "Lo desarrollé por mi cuenta." : "Trabajamos en un equipo de cuatro personas.";
    if (/aprendiste/.test(q) && lastProject === "Sendix") return "Aprendí a separar el borrador de la sesión para conservarlo si caduca el código QR.";
    return spanishProjects[lastProject];
  }
  if (/^(hola|buenas)$/.test(q)) return "¡Hola! Soy el asistente de IA de Léo. ¿Qué te gustaría saber?";
  if (/gracias/.test(q)) return "¡De nada! Si quieres, puedo contarte más sobre mis proyectos.";
  if (/idioma|hablas|espanol/.test(q) && !/programaci/.test(q)) return "Como asistente puedo responder en español. Léo es francófono y habla inglés (B2–C1), alemán (A2) y mandarín (A1).";
  if (/contact|correo/.test(q)) return "leo.sibour@outlook.com";
  if (/cuando|disponib|buscas|china|2028/.test(q)) return "Busco unas prácticas de fin de estudios de seis meses en el extranjero a partir de enero de 2028. Me interesa especialmente China.";
  if (/onu|naciones unidas|trabaj|bangkok|experiencia/.test(q)) return "Hago prácticas en las Naciones Unidas en Bangkok. Mi equipo se comunica en inglés. He trabajado en una migración a Spring Boot y en una interfaz React para gestionar idiomas.";
  if (/estudi|epita|formacion/.test(q)) return "Estudio informática en EPITA Lyon, con especialización en inteligencia artificial y algoritmos de grafos. También estudié un semestre en Dublín.";
  if (/proyecto|desarroll/.test(q)) return "He creado Sendix, Linux-Hantype y Brainix Runner. Ahora trabajo en NeuroTraffic, un simulador de tráfico. ¿Cuál te interesa?";
  if (/programa|lenguaje|tecnologia|habilidad/.test(q)) return "Uso Java y Spring Boot para el backend, Python para IA y C, C++ y Zig para sistemas y juegos.";
  if (/quien|sobre ti|nombre|donde vives|que haces/.test(q)) return "Soy Léo Sibour, estudiante francés de EPITA Lyon. Me especializo en IA y grafos y hago prácticas en las Naciones Unidas en Bangkok.";
  return "No encuentro ese dato en mi perfil. Puedes preguntarme por mis estudios, mis proyectos o mis prácticas.";
}

const modelToggle = get("#load-model");
const modelState = get("#model-state");
const controlText = key => assistantLabels[key][languages.indexOf(lang)];
let engine;
let state = "idle";
let job;
let sequence = 0;

function displayModel(percent) {
  modelToggle.textContent = controlText(state);
  const label = {ready:"active", failed:"error", idle:"note"}[state];
  modelState.textContent = label ? controlText(label) : "Qwen · " + (percent || 0) + "%";
}

function releaseModel(next = "idle") {
  engine?.terminate();
  engine = null;
  state = next;
  job?.finish("");
  displayModel();
}

modelToggle.onclick = () => {
  if (engine) return releaseModel();
  state = "loading";
  displayModel();
  try {
    engine = new Worker("model.js?v=19", {type:"module"});
    engine.onerror = () => releaseModel("failed");
    engine.onmessage = ({data}) => {
      if (data.state === "failed") return releaseModel("failed");
      if (data.state) {
        state = data.state;
        displayModel(data.percent);
      } else if (job && data.id === job.id) {
        job.finish(data.reply);
      }
    };
  } catch {
    releaseModel("failed");
  }
};

function runLocal(text, fact, code) {
  const project = projects.find(p => p.title === lastProject);
  const profile = [
    "Léo Sibour, French student at EPITA Lyon. AI and graph algorithms.",
    "Software engineering intern at the United Nations in Bangkok. Previously studied in Dublin.",
    "Looking for a six-month internship abroad from January 2028, especially in China.",
    "French native, English B2–C1, German A2, Mandarin A1.",
    messages.unStory.en,
    messages.chausseaStory.en,
    "Projects: " + projects.map(p => p.title).join(", ")
  ];
  if (project) profile.push(project.title, project.story, project.skills, project.learned, project.detail);
  if (fact && !chatCopy.unknown.includes(fact) && !fact.startsWith("No encuentro")) profile.push(fact);
  const language = {en:"English", es:"Spanish", zh:"Chinese", fr:"French", de:"German", it:"Italian", pt:"Portuguese", ja:"Japanese", ru:"Russian"}[code] || "the same language as the user’s question";
  return new Promise(resolve => {
    const id = ++sequence;
    const timer = setTimeout(() => releaseModel("failed"), 45000);
    job = {id, finish(value) {
      clearTimeout(timer);
      job = null;
      resolve(value);
    }};
    engine.postMessage({id, text, language, context:profile.join("\n")});
  });
}

let replyLanguage;
function quickAnswer(text, hint) {
  const detected = hint ? lang : questionLanguage(text);
  replyLanguage = detected || replyLanguage || lang;
  if (identityQuestion(text)) {
    lastProject = null;
    return identities[replyLanguage] || identities.en;
  }
  const origin = {
    pt: "Sou francês.", es: "Soy francés.", fr: "Je suis français.", it: "Sono francese.",
    en: "I’m French.", zh: "我是法国人。", de: "Ich bin Franzose."
  };
  if (/nationality|nationalite|nacionalidad|nazionalita|nationalitat|国籍|de donde eres/i.test(normalizeQuestion(text))) {
    return origin[replyLanguage] || origin.en;
  }
  const study = studies[replyLanguage];
  if (study && study[0].test(normalizeQuestion(text))) return study[1];
  if (replyLanguage === "es") return spanishAnswer(text);
  const code = languages.includes(replyLanguage) ? replyLanguage : lang;
  return answerQuestion(text, hint, code);
}

async function respond(text, fact) {
  const code = questionLanguage(text);
  const known = !chatCopy.unknown.includes(fact) && !fact.startsWith("No encuentro");
  const supported = languages.includes(replyLanguage) || replyLanguage === "es";
  if (fact === "Sou francês." || fact === "Sono francese." || identityQuestion(text) || studies[replyLanguage]?.[1] === fact || state !== "ready") return fact;
  if (known && supported && (code || text.trim().split(/\s+/).length < 3)) return fact;

  const answer = await runLocal(text, fact, code);
  if (!answer || answer.length > 300 || !/[.!?。！？]$/.test(answer.trim()) || /UNKNOWN|https?:|@|<\|/i.test(answer)) return fact;
  return {generated: answer};
}
