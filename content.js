const copy = {
  skip: ["Pular para o conteúdo", "Skip to content"],
  role: [
    "Desenvolvedor front-end & estudante.",
    "Front-end developer & student.",
  ],
  intro: [
    "Estou no Ensino Médio, construo interfaces e estudo o que acontece por trás delas. Meu próximo passo é a engenharia de software.",
    "I’m in high school. I build interfaces and study what happens behind them. Software engineering is where I want to go next.",
  ],
  explore: ["Explorar projetos", "Explore projects"],
  reach: ["Entrar em contato", "Get in touch"],
  figure: ["Fig. 01 — Avatar pessoal", "Fig. 01 — Personal avatar"],
  selection: ["Seleção de trabalhos", "Selected work"],
  projects: ["Projetos", "Projects"],
  archive: ["Mais projetos", "More projects"],
  about: ["Sobre mim", "About me"],
  bio: [
    "Na internet, assino PixelBarz. Comecei a fazer sites no tempo livre e gosto de voltar a um projeto para descobrir o que posso simplificar.",
    "Online, I go by PixelBarz. I started making websites in my spare time. I like revisiting a project to see what I can simplify.",
  ],
  personal: [
    "No Linux, essa curiosidade vira configuração e experimento. No meu dia a dia, gosto de Persona e Evangelion. Às vezes dá para reconhecer essas referências nas interfaces que faço.",
    "With Linux, that curiosity turns into tinkering with my setup. In my day to day, I enjoy Persona and Evangelion. Sometimes those influences surface in my interfaces.",
  ],
  tools: ["Tecnologias e ferramentas", "Technologies and tools"],
  journey: ["Jornada", "Journey"],
  now: ["Atualmente", "Right now"],
  studies: ["Estudos", "Studies"],
  contact: ["Contato", "Contact"],
  hello: ["Vamos conversar?", "Get in touch."],
  invite: [
    "Para falar sobre um projeto, trocar experiências ou conversar sobre oportunidades, me encontre por aqui.",
    "For project questions, opportunities or a conversation about what you’re building, you can find me here.",
  ],
  top: ["Voltar ao início ↑", "Back to top ↑"],
  home: ["Início", "Home"],
  source: ["Código-fonte", "Source code"],
  demo: ["Ver projeto", "Open project"],
  live: ["Publicado", "Published"],
  screenshot: ["Captura de tela de", "Screenshot of"],
  dark: ["Tema escuro", "Dark theme"],
  navigation: ["Principal", "Primary"],
  avatar: [
    "Avatar de mangá usado por PixelBarz",
    "Manga avatar used by PixelBarz",
  ],
  off: ["Som desligado", "Sound off"],
  on: ["Som ligado", "Sound on"],
  unavailable: ["Áudio indisponível", "Audio unavailable"],
  morning: ["Bom dia, eu sou", "Good morning, I’m"],
  afternoon: ["Boa tarde, eu sou", "Good afternoon, I’m"],
  evening: ["Boa noite, eu sou", "Good evening, I’m"],
};
const navigation = [
  ["inicio", "home"],
  ["projetos", "projects"],
  ["perfil", "about"],
  ["jornada", "journey"],
  ["estudos", "studies"],
  ["contato", "contact"],
];
const projects = [
  {
    name: "StudyOS",
    repo: "studyos",
    status: ["Publicado", "Published"],
    demo: "https://pixelbarz.github.io/studyos/",
    category: ["Produtividade", "Productivity"],
    stack: ["React", "TypeScript", "IndexedDB"],
    description: [
      "Um planner para reunir tarefas e organizar os estudos, mesmo quando a conexão cai. Os dados ficam no próprio dispositivo.",
      "A planner for keeping track of assignments and study sessions, even offline. Data stays on the device.",
    ],
  },
  {
    name: "TeemoBOT",
    repo: "TeemoBOTSITE",
    status: ["Publicado", "Published"],
    demo: "https://pixelbarz.github.io/TeemoBOTSITE/",
    category: ["Comunidade", "Community"],
    stack: ["HTML", "CSS", "JavaScript"],
    description: [
      "O manual do meu bot de Discord reúne comandos de economia, recompensas e moderação para quem administra ou participa de um servidor.",
      "The companion site for my Discord bot brings economy, reward and moderation commands together for server admins and members.",
    ],
  },
  {
    name: "Casa Trigo Zero",
    repo: "casatrigozero",
    status: ["Publicado", "Published"],
    demo: "https://casatrigozero.com/",
    category: ["Site para cliente", "Client website"],
    stack: ["HTML", "CSS", "JavaScript"],
    description: [
      "Uma vitrine para quem procura a padaria artesanal e quer conhecer seus produtos sem glúten e sem leite.",
      "A storefront for people looking for the artisan bakery and its gluten-free, dairy-free products.",
    ],
  },
  {
    name: "Biocalculadora",
    repo: "biocalculadora",
    status: ["Publicado", "Published"],
    demo: "https://pixelbarz.github.io/biocalculadora/",
    category: ["Computação aplicada", "Applied computing"],
    stack: ["HTML", "CSS", "JavaScript"],
    description: [
      "Uma ferramenta para reunir os cálculos usados na análise da qualidade do bioetanol em uma única interface.",
      "A single interface for calculations used to assess bioethanol quality.",
    ],
  },
  {
    name: "PixelBarz.cc",
    repo: "meusite",
    status: ["Publicado", "Published"],
    demo: "https://pixelbarz.cc/",
    category: ["Página pessoal", "Personal website"],
    stack: ["React", "TypeScript", "Vite"],
    description: [
      "Reuni meus perfis de jogos e redes sociais em um só endereço. É por lá que você encontra meu Steam, Twitch e YouTube.",
      "I keep my gaming and social profiles in one place. You can find me on Steam, Twitch and YouTube from there.",
    ],
  },
];
const journey = [
  {
    date: "2026-02",
    title: ["Casa Trigo Zero", "Casa Trigo Zero"],
    body: [
      "Um site para apresentar uma padaria artesanal e seu trabalho.",
      "A website introducing an artisan bakery and its work.",
    ],
  },
  {
    date: "2026-04",
    title: ["Biocalculadora", "Biocalculadora"],
    body: [
      "Levei um problema de análise de bioetanol para a web.",
      "I brought a bioethanol analysis problem to the web.",
    ],
  },
  {
    date: "2026-07",
    title: ["StudyOS", "StudyOS"],
    body: [
      "Comecei um planner de estudos que guarda os dados localmente.",
      "I started a study planner that stores data locally.",
    ],
  },
  {
    date: "2026-11",
    title: ["Site do TeemoBOT", "TeemoBOT website"],
    body: [
      "Organizei a documentação dos comandos do bot para a comunidade.",
      "I organised the bot’s command reference for its community.",
    ],
  },
];
const studies = [
  {
    title: ["Back-end", "Back-end development"],
    body: [
      "Depois de construir a interface, quero entender o caminho dos dados. Esse é o foco dos meus estudos de back-end.",
      "After building the interface, I want to understand how the data moves. That’s the focus of my back-end studies.",
    ],
  },
  {
    title: [
      "Ensino Médio e próximos passos",
      "High school and what comes next",
    ],
    body: [
      "Concilio o Ensino Médio com projetos de programação. Quero aprofundar minha base em ciência da computação e seguir para engenharia de software.",
      "I balance high school with programming projects. I want to deepen my understanding of computer science and pursue software engineering.",
    ],
  },
];
const technologies = [
  ["html5", "HTML"],
  ["css3", "CSS"],
  ["javascript", "JavaScript"],
  ["typescript", "TypeScript"],
  ["react", "React"],
  ["git", "Git"],
  ["linux", "Linux"],
];
const contacts = [
  {
    label: ["GitHub", "GitHub"],
    url: "https://github.com/pixelbarz",
    icon: "github",
  },
  {
    label: ["LinkedIn", "LinkedIn"],
    url: "https://www.linkedin.com/in/jos%C3%A9-braz-9842023a8/",
    icon: "linkedin",
  },
  { label: ["Twitter / X", "Twitter / X"], url: "https://x.com/pixelbarz" },
  {
    label: ["Meus links", "My links"],
    url: "https://pixelbarz.cc/",
  },
];
