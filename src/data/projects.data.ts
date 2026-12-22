import type { Project, Translatable } from './types';
import { LUCY_LINKS } from './contact.data';

/**
 * Projects, shown in this order on the Projects page.
 * `featured` ones get a detail page (/projects/<id>); the rest go to the compact archive.
 * Media: drop files in src/assets/projects/<id>/ (see projectMedia.ts).
 */
export const LOCAL_PROJECTS: Translatable<Project>[] = [
  {
    id: 'lucy',
    featured: true,
    name: 'Lucy',
    type: 'Robotics framework',
    status: 'active',
    stack: 'ROS 2 / C++ / Rust / Python / TypeScript / React',
    description: `> One platform // Any robot

Lucy is an open-source robotics framework that makes robots simpler to use: the same commands drive an emulator, a simulation or the real robot.

The problem: every robot comes with its own software stack, so a control interface or an AI layer has to be rewritten for each one. Lucy puts a single core in between: robots plug in on one side, interfaces on the other, and anything written once works with every supported robot.

How it fits together:
• Core: runs all the ROS 2 logic on top of ros2_control. Each robot is described in its own package: model, motors and sensors.
• Backends: an emulator that needs no robot, the Gazebo physics simulation (Linux and macOS), or the real hardware. Position limits and thermal protection run in the Rust firmware.
• Interfaces: the Lucy Control Panel, a web app to see, move and calibrate the robot, and a CLI. Any other interface can be plugged in or built.
• Addons: optional modules added with one command, such as hand tracking, a leader arm, poses or video streaming.
• Robots: the SO-101 arm (stable) and InMoov, the open-source humanoid by Gaël Langevin (experimental). Other robots can be added.
• Install: everything lives in one repository and runs natively on Linux, macOS and Windows, without Docker (Pixi + RoboStack).

Software is licensed under GPL-3.0; robot models keep their own licences.`,
    technologies: ['ROS 2', 'ros2_control', 'C++', 'Rust', 'Python', 'TypeScript', 'React', 'Gazebo', 'Pixi', 'RoboStack', 'URDF', 'InMoov', 'SO-101'],
    repository: 'https://github.com/Lucy-Robotics/lucy',
    links: [
      { url: LUCY_LINKS.site, label: 'Website' },
      { url: LUCY_LINKS.docs, label: 'Public documentation' },
      { url: LUCY_LINKS.projects, label: 'Roadmap & development cycle' },
      { url: LUCY_LINKS.github, label: 'Lucy-Robotics on GitHub' },
      { url: LUCY_LINKS.discord, label: 'Community Discord' },
    ],
    highlights: [
      'Architecting a modular, robot-agnostic framework on ROS 2',
      'Hardware abstraction in C++ with ros2_control for real-time actuator control',
      'Same commands on the emulator, in Gazebo and on the real robot',
      'Lucy Control Panel and CLI as ready-to-use interfaces',
      'Open-source community, public documentation, roadmap and issue tracking',
    ],
    facts: {
      Role: 'Co-founder & product manager',
      Team: "6 Master's (M2) students",
      Started: 'October 2024',
      Codebase: 'A single repository since December 2026',
      Status: 'SO-101 support added in Sept. 2026, 2 beta tests done, v1 targeted for Q1 2027',
    },
    fr: {
      type: 'Framework robotique',
      facts: {
        Rôle: 'Co-fondateur & product manager',
        Équipe: '6 étudiants en Master 2',
        Début: 'Octobre 2024',
        Code: 'Un seul dépôt depuis décembre 2026',
        Statut: 'Support du SO-101 ajouté en sept. 2026, 2 bêta-tests réalisés, v1 prévue pour le T1 2027',
      },
      description: `> Une plateforme // N'importe quel robot

Lucy est un framework robotique open source qui simplifie l'utilisation des robots : les mêmes commandes pilotent un émulateur, une simulation ou le robot réel.

Le problème : chaque robot arrive avec sa propre pile logicielle, et une interface de contrôle ou une couche d'IA doit être réécrite pour chacun. Lucy place un cœur unique entre les deux : les robots se branchent d'un côté, les interfaces de l'autre, et ce qui est écrit une fois fonctionne avec tous les robots supportés.

Comment ça s'articule :
• Le cœur : il exécute toute la logique ROS 2 au-dessus de ros2_control. Chaque robot est décrit dans son propre package : modèle, moteurs et capteurs.
• Les backends : un émulateur qui ne demande aucun robot, la simulation physique Gazebo (Linux et macOS) ou le matériel réel. Les limites de position et la protection thermique tournent dans le firmware Rust.
• Les interfaces : le Lucy Control Panel, une application web pour voir, bouger et calibrer le robot, et une CLI. N'importe quelle autre interface peut être branchée ou développée.
• Les addons : des modules optionnels ajoutés en une commande, comme le suivi de la main, un bras leader, des poses ou le flux vidéo.
• Les robots : le bras SO-101 (stable) et InMoov, l'humanoïde open source de Gaël Langevin (expérimental). D'autres robots peuvent être ajoutés.
• L'installation : tout est réuni dans un seul dépôt et tourne nativement sur Linux, macOS et Windows, sans Docker (Pixi + RoboStack).

Le logiciel est sous licence GPL-3.0 ; les modèles de robots gardent leur propre licence.`,
      links: [
        { url: LUCY_LINKS.site, label: 'Site web' },
        { url: LUCY_LINKS.docs, label: 'Documentation publique' },
        { url: LUCY_LINKS.projects, label: 'Feuille de route & cycle de développement' },
        { url: LUCY_LINKS.github, label: 'Lucy-Robotics sur GitHub' },
        { url: LUCY_LINKS.discord, label: 'Discord de la communauté' },
      ],
      highlights: [
        'Architecture d\'un framework modulaire et indépendant du robot, basé sur ROS 2',
        'Abstraction matérielle en C++ avec ros2_control pour le contrôle temps réel des actionneurs',
        'Mêmes commandes sur l\'émulateur, dans Gazebo et sur le robot réel',
        'Lucy Control Panel et CLI comme interfaces prêtes à l\'emploi',
        'Communauté open source, documentation publique, feuille de route et suivi des tickets',
      ],
    },
  },
  {
    id: 'huri',
    featured: true,
    name: 'HuRI | Human-Robot Interaction',
    type: 'AI framework',
    status: 'active',
    stack: 'Python / Ray Serve',
    description: 'AI framework developed at Lucy-Robotics for human-robot interaction: a realtime conversational pipeline for robots and avatars. Speech goes in, answers come out as text, voice and gestures. One server handles several clients at once, each user has their own memory and documents, and every step is a plugin that can be replaced.',
    technologies: ['Python', 'Ray Serve', 'Speech-to-Speech', 'LLM', 'RAG', 'Gesture generation'],
    repository: 'https://github.com/Lucy-Robotics/huri-core',
    fr: {
      name: 'HuRI | Interaction humain-robot',
      type: 'Framework d\'IA',
      description: 'Framework d\'IA développé chez Lucy-Robotics pour l\'interaction humain-robot : une chaîne conversationnelle en temps réel pour robots et avatars. On lui parle, il répond en texte, voix et gestes. Un serveur gère plusieurs clients à la fois, chaque utilisateur a sa propre mémoire et ses documents, et chaque étape est un plugin remplaçable.',
      technologies: ['Python', 'Ray Serve', 'Speech-to-Speech', 'LLM', 'RAG', 'Génération de gestes'],
    },
  },
  {
    id: 'not-a-rhythm-game',
    featured: true,
    name: 'Not A Rhythm Game',
    type: 'Desktop game',
    status: 'completed',
    stack: 'C++',
    description: 'Open-source rhythm game inspired by Muse Dash, with a complete level editor and a custom audio engine.',
    technologies: ['C++', 'ImGui', 'GLFW', 'BASS'],
    repository: 'https://github.com/Mael-RABOT/NotARhythmGame',
    fr: {
      type: 'Jeu PC',
      description: 'Jeu de rythme open source inspiré de Muse Dash, avec un éditeur de niveaux complet et un moteur audio maison.',
    },
  },
  {
    id: 'ast3roid',
    featured: true,
    name: 'Ast3roid',
    type: 'Desktop game',
    status: 'completed',
    stack: 'Rust / Bevy',
    description: 'Small spaceship game inspired by the arcade classic Asteroids, made entirely in Rust with the Bevy engine. Developed as part of the "Design of a Game Software" course at Chung-Ang University, Seoul.',
    technologies: ['Rust', 'Bevy', 'Blender', 'Texturing', 'Lighting', 'SFX / VFX', 'Game design'],
    demo: 'https://mael-rabot.itch.io/ast3roid',
    links: [
      { url: 'https://mael-rabot.itch.io/ast3roid', label: 'Play on itch.io' },
      { url: 'https://www.cau.ac.kr/', label: 'Chung-Ang University' },
    ],
    highlights: [
      'Game design and most of the asset creation',
      '3D modelling and texturing in Blender',
      'Work on the lighting system',
      'Some sound and visual effects (SFX / VFX)',
    ],
    fr: {
      type: 'Jeu PC',
      description: 'Petit jeu de vaisseau spatial inspiré du classique d\'arcade Asteroids, entièrement réalisé en Rust avec le moteur Bevy. Développé dans le cadre du cours « Design of a Game Software » à l\'université Chung-Ang de Séoul.',
      technologies: ['Rust', 'Bevy', 'Blender', 'Texturing', 'Éclairage', 'SFX / VFX', 'Game design'],
      links: [
        { url: 'https://mael-rabot.itch.io/ast3roid', label: 'Jouer sur itch.io' },
        { url: 'https://www.cau.ac.kr/', label: 'Université Chung-Ang' },
      ],
      highlights: [
        'Game design et la majeure partie de la création des assets',
        'Modélisation 3D et texturing sous Blender',
        'Travail sur le système d\'éclairage',
        'Quelques effets sonores et visuels (SFX / VFX)',
      ],
    },
  },
  {
    id: 'area',
    name: 'AREA',
    type: 'Web application',
    status: 'completed',
    stack: 'TypeScript / Go',
    description: 'Recreation of the IFTTT action-reaction automation platform, with OAuth2 and two-factor authentication.',
    technologies: ['Vite', 'TypeScript', 'Go', 'OAuth2', '2FA', 'Docker'],
    repository: 'https://github.com/ASM-Studios/AREA',
    fr: {
      type: 'Application web',
      description: 'Reproduction de la plateforme d\'automatisation action-réaction IFTTT, avec authentification OAuth2 et double facteur.',
    },
  },
  {
    id: 'r-type',
    featured: true,
    name: 'R-Type',
    type: 'Game engine',
    status: 'completed',
    stack: 'C++',
    description: 'Cross-platform ECS game engine recreating the arcade classic R-Type, with networked multiplayer.',
    technologies: ['C++', 'CMake', 'Cross-platform', 'ECS architecture'],
    repository: 'https://github.com/ASM-Studios/R-Type',
    fr: {
      type: 'Moteur de jeu',
      description: 'Moteur de jeu ECS multiplateforme recréant le classique d\'arcade R-Type, avec multijoueur en réseau.',
      technologies: ['C++', 'CMake', 'Multiplateforme', 'Architecture ECS'],
    },
  },
  {
    id: 'office-du-tourisme',
    name: 'Office Du Tourisme',
    type: 'Web application',
    status: 'completed',
    stack: 'JavaScript',
    description: 'Game-jam project: a GeoGuessr-style exploration game built on the Google Maps Street View API.',
    technologies: ['JavaScript', 'Google Maps API', 'HTML5 / CSS3'],
    repository: 'https://github.com/ASM-Studios/officeDuTourisme-Front',
    fr: {
      type: 'Application web',
      description: 'Projet de game jam : un jeu d\'exploration façon GeoGuessr basé sur l\'API Google Maps Street View.',
    },
  },
  {
    id: 'corewar',
    name: 'Corewar',
    type: 'System programming',
    status: 'completed',
    stack: 'C',
    description: 'Virtual machine arena and bytecode assembler where competing programs fight for survival in memory.',
    technologies: ['C', 'Assembly', 'Virtual machine', 'Compiler design'],
    repository: 'https://github.com/ASM-Studios/ASM-corewar',
    fr: {
      type: 'Programmation système',
      description: 'Arène de machine virtuelle et assembleur de bytecode où des programmes s\'affrontent pour survivre en mémoire.',
      technologies: ['C', 'Assembleur', 'Machine virtuelle', 'Compilation'],
    },
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    type: 'Web application',
    status: 'active',
    stack: 'TypeScript / React',
    description: 'This site: one design-token file driving MUI and CSS variables, light/dark themes with a pixel-grid View Transition, prerendered pages in English and French, and a CV PDF generated from the same data at build time.',
    technologies: ['React', 'TypeScript', 'Vite', 'MUI', 'i18next', 'View Transitions API', 'Puppeteer'],
    repository: 'https://github.com/Mael-RABOT/portfolio',
    fr: {
      type: 'Application web',
      description: 'Ce site : un seul fichier de design tokens qui alimente MUI et les variables CSS, des thèmes clair/sombre avec une View Transition en grille de pixels, des pages pré-rendues en anglais et en français, et un CV PDF généré à partir des mêmes données au build.',
    },
  },
  {
    id: 'pandoc',
    name: 'Pandoc Parser',
    type: 'System tool',
    status: 'completed',
    stack: 'Haskell',
    description: 'Document format parser and converter written in Haskell, built on AST transformations.',
    technologies: ['Haskell', 'Functional programming', 'Document processing'],
    repository: 'https://github.com/Mael-RABOT/Pandoc',
    fr: {
      type: 'Outil système',
      description: 'Parseur et convertisseur de formats de documents écrit en Haskell, basé sur des transformations d\'AST.',
      technologies: ['Haskell', 'Programmation fonctionnelle', 'Traitement de documents'],
    },
  },
  {
    id: 'teams-clone',
    name: 'Teams TUI Clone',
    type: 'Terminal application',
    status: 'completed',
    stack: 'C',
    description: 'Lightweight terminal clone of Microsoft Teams with multi-client messaging over network sockets.',
    technologies: ['C', 'TUI', 'BSD sockets', 'Networking'],
    repository: 'https://github.com/Mael-RABOT/microsoftTeams',
    fr: {
      type: 'Application terminal',
      description: 'Clone léger de Microsoft Teams en terminal, avec messagerie multi-clients via sockets réseau.',
      technologies: ['C', 'TUI', 'Sockets BSD', 'Réseau'],
    },
  },
  {
    id: 'ai-number-recognition',
    name: 'AI Number Recognition',
    type: 'Machine learning',
    status: 'completed',
    stack: 'Python',
    description: 'Neural network built from scratch to recognise and classify hand-drawn digits.',
    technologies: ['Python', 'Machine learning', 'Computer vision', 'Neural networks'],
    repository: 'https://github.com/Mael-RABOT/AI_number_recognition',
    fr: {
      name: 'Reconnaissance de chiffres par IA',
      type: 'Machine learning',
      description: 'Réseau de neurones codé from scratch pour reconnaître et classer des chiffres dessinés à la main.',
      technologies: ['Python', 'Machine learning', 'Vision par ordinateur', 'Réseaux de neurones'],
    },
  },
];
