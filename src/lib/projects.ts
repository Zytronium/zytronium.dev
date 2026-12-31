import { Project } from '@/types/project';

export const networkingProjectIds: Set<string> = new Set([]);

export const projects: Project[] = [
  {
    id: 'ma.rs',
    title: 'Ma.rs',
    description:
      'A desktop game written in Rust that takes place at an abandoned NASA base on Mars.',
    fullDescription:
      'Ma.rs, named as a pun on Rust files using `.rs` file extensions, is a desktop video ' +
      'game for Windows, macOS, and Linux that takes place at an abandoned NASA base on Mars ' +
      'in the 2050\'s. The backstory is that you are an astronaut from a mission to Mars that ' +
      'established a temporary base on Mars for research purposes. The team finished its mission ' +
      'and left the planet, but you managed to get left behind. Your goal is to survive and thrive ' +
      'until you can signal for help and wait for rescue to arrive. At your disposal is a drivable ' +
      'rover at the surface, as well as a rather large facility built during the mission, which ' +
      'contains oxygen generators, atmospheric condensers (for water), solar power generators, ' +
      'and gardens for food, all of which must be maintained to keep you alive.' +
      '\n\n' +
      'As of January 1st, 2027, the game is still in early development. One of the main goals of ' +
      'this project is to use no AI code at all. So far, this goal has been a success. All code ' +
      'and textures are created by me, and all audio tracks are human-made royalty free audio files.',
    tags: ['Rust', 'Video Games', 'Bevy', 'SciFi'],
    links: {
      github: 'https://github.com/Zytronium/ma_rs',
    },
    image: '/images/project_thumbnails/ma.rs.webp'
  },
  {
    id: 'badscript',
    title: 'BadScript - Interpreted Scripting Language',
    description:
      'An experiment in building a scripting language without knowing how to do it the right way.',
    fullDescription:
      'Since I\'ve been learning Rust, which is a very fast, memory-safe low-level ' +
      'programming language, I decided I wanted to try programming a language interpreter ' +
      'in Rust. Since I know it will never be good, I decided to call it BadScript. The ' +
      'intention is not so much to create a useful language, but instead experiment and ' +
      'learn about how interpreters work.' +
      '\n\n' +
      'As of the writing of this, I haven\'t made too much progress, as it\'s turning out ' +
      'to be more work than expected, but I\'m having fun with it.' +
      '\n\n' +
      'The other goal of this project is to build something with as little AI assistance ' +
      'as possible. This is because I have been using so much AI lately that my programming ' +
      'skills are not what they used to be, so I\'ve significantly limited my usage of AI ' +
      'in this project to help recover, and it\'s going quite well! If I had to guess, less ' +
      'than 20 lines, out of almost 700 (as of October 25, 2026), are AI generated. This has ' +
      'the added bonus of me actually knowing how my code works, therefore giving me the ability ' +
      'to troubleshoot and add features without having to rely on AI for most of it.',
    tags: ['Rust', 'Interpreters', 'Experiments'],
    links: {
      github: 'https://github.com/Zytronium/badscript_lang',
    },
    image: '/images/project_thumbnails/badscript.webp'
  },
  {
    id: 'luminous',
    title: 'Luminous',
    description:
      'A chat app for Atlas School alumni with cross-application messaging',
    fullDescription:
        'Luminous, named after the Atlas School mascot, Lumi, is an online chat platform ' +
        'exclusively for Atlas School students and alumni. Built primarily with Next.js, ' +
        'Express.js, React, Electron, and Discord.py, it aims to unify the Atlas School ' +
        'alumni community by bridging the gap between the alumni Discord server and the ' +
        'Root community that split off from it in the midst of Discord controversy. ' +
        '\n\n' +
        'Luminous will provide us with our own custom-built chat platform so we have total ' +
        'control and privacy. Its currently experimental cross-application chat bridges ' +
        'messages sent on our Discord server directly to our Luminous app and vice versa, ' +
        'allowing users who don\'t migrate to Luminous to have seamless communication with ' +
        'users who migrate to Luminous. It\'s also planned to bridge Root messages as well, ' +
        'but that has not yet been implemented. Once fully implemented, the Luminous bridge ' +
        'will allow seamless real-time communication between all three platforms.' +
        '\n\n' +
        'The experimental Discord bridge currently works via Discord bot and a webhook. ' +
        'This Discord bot listens to the WebSocket from our Supabase realtime database ' +
        'to provide live messaging in the connected channel(s) from Luminous to Discord. ' +
        'At the same time, the Discord bot listens to Discord messages sent in the connected ' +
        'channels(s) and sends them to Luminous in real time.' +
        '\n\n' +
        'Luminous is not just a cross-application messaging app, however. It\'s a private ' +
        'hub for Atlas School alumni and students to communicate and plan events together. ' +
        'All users must sign up with their school email address, and then verify their email. ' +
        'This entirely prevents bot accounts and bad actors. Messages will also be end-to-end ' +
        'encrypted, giving us extra privacy and security.' +
        '\n\n' +
        'Luminous is available on the web (desktop and mobile) and as an installable desktop ' +
        'app for Windows and Linux. When running the desktop app, much like Discord, the app ' +
        'has the optional ability to minimize to the system tray on close, keeping it running ' +
        'in the background while listening for new messages and sending system notifications ' +
        'when the user is mentioned.' +
        '\n\n' +
        'A team of volunteer alumni are actively collaborating on this project to make it our ' +
        'own. The project has been ongoing since February 2026.',
    tags: ['TypeScript', 'Electron', 'Express.js', 'Next.js', 'React', 'TailwindCSS', 'Supabase', 'Database', "Python", "Discord.py", "Collaboration"],
    links: {
      github: 'https://github.com/zytronium/luminous',
      live: 'https://luminous-chat.vercel.app/'
    },
    image: '/images/project_thumbnails/luminous.webp'
  },
  {
    id: 'starscape-text-adventure',
    title: 'Starscape: Text Adventure',
    description:
      'A fan-made remake of the Roblox game, Starscape, but as a text adventure game.',
    fullDescription:
      'Starscape: Text Adventure is a singleplayer fan game based on the multiplayer ' +
      'Roblox game, Starscape, originally by "Zolar Keth", AKA Ethan Witt. ' +
      'The original Starscape is a 3D open-universe game with over 4,500 unique, ' +
      'procedurally generated star systems. In Starscape, you can do just about ' +
      'anything. You can mine asteroids for resources, fight ancient drones, ' +
      'complete missions for different factions, help the warring nations fight ' +
      'for territory, participate in massive player-versus-player space battles, ' +
      'explore the natural beauty of the galaxy, find hidden lore-heavy secrets ' +
      'in deep space, and much more. It\'s an amazing game that is, in my opinion, ' +
      'one of the most underrated games on Roblox. Starscape Text Adventure shares ' +
      'most of these features, but transformed into text-based gameplay. It even ' +
      'includes realtime text-based combat, using your number pad or arrow keys ' +
      'to dodge enemy fire and holding the space bar to fire back.' +
      '\n\n' +
      'The original Starscape, at the time of making this game, is a sadly dying ' +
      'game. Its developer rarely updates the game, the marketplace is shut down ' +
      'due to exploits and lack of time to patch them, and the active player count ' +
      'is the lowest its been since it first released. Starscape: Text Adventure ' +
      'uses this as part of its core lore. In this game, the game has completely ' +
      'died. You are the last real player, but you play anyway because you can ' +
      'appreciate such a gem of a game, even when some of the core mechanics ' +
      'don\'t function with no players. That\'s okay, because the core mechanics ' +
      'have changed to work well in singleplayer now. Everyone else is an NPC. ' +
      'You rule the galaxy.' +
      '\n\n' +
      'Starscape: Text Adventure utilizes Pygame for immersive audio, reusing ' +
      'the same soundtrack used in the original Starscape. It even saves your ' +
      'progress so you can come back and continue later, or start another save ' +
      'and start from scratch.' +
      '\n\n' +
      'The game also has its own website where you can download it for Windows ' +
      'or Linux. Once downloaded, there\'s no need to return to the website to ' +
      'update; the game can update itself! There\'s also a native installer ' +
      'built in Rust, so you can find the game in your app launcher easily. ' +
      'Go ahead and try it out and live the greatest space adventure one could ' +
      'imagine!',
    tags: ['Python', 'Game Development', 'Pygame', 'Rust'],
    links: {
      github: 'https://github.com/zytronium/starscape_text_adventure',
      live: 'https://starscape.zytronium.dev/'
    },
    image: '/images/project_thumbnails/starscape_text_adventure.webp'
  },
  {
    id: 'minecraft-rust-edition',
    title: 'Minecraft: Vibed Edition',
    description:
      'A 90% AI generated early Minecraft clone built in Rust.',
    fullDescription:
      'Minecraft: Vibed edition is an experiment where I used Claude to AI generate ' +
      'from scratch a Minecraft clone in Rust. I chose Rust for two reasons: first, ' +
      'I\'m trying to learn Rust, and second, it\'s a fast language, which makes ' +
      'great performance and world generation speed.' +
      '\n\n' +
      'As of the writing of this, I have been working on this project for 4 days ' +
      'and already have world generation, basic creative and spectator modes, ' +
      '9 different blocks, not including air, world save files, a pause menu, and ' +
      'a main menu. While 99% of the code is AI generated, the block textures are ' +
      '100% man-made. I created 8x8 block textures to make it easier and faster to ' +
      'draw textures, and I\'m surprised how good they look.' +
      '\n\n' +
      'While this project started out easy, as the codebase grew larger and larger, ' +
      'getting Claude to understand the full context and provide large scale refactors ' +
      'became more and more difficult, sometimes requiring a dozen prompts to get something ' +
      'right, while it would only take 1-2 prompts on day 1.' +
      '\n\n' +
      'For more details, read the README.md on the GitHub repository. It outlines ' +
      'the progress made each day.',
    tags: ['Rust', 'AI', 'Prompt Engineering', 'Game Development', 'Minecraft'],
    links: {
      github: 'https://github.com/zytronium/minecraft_vibed_edition'
    },
    image: '/images/project_thumbnails/mcve.webp'
  },
  {
    id: 'stellicast',
    title: 'Stellicast',
    description:
      'A YouTube-like platform that doesn\'t invade user privacy, track or sell user ' +
      'data, bombard users with too many ads, or block users with a VPN or ad-blocker.',
    fullDescription:
      'Stellicast is a YouTube alternative platform that aims to become a better version ' +
      'of YouTube, getting rid of everything people dislike about YouTube and providing a ' +
      'privacy-focused experience. It\'s built with Next.js, React, TailwindCSS, and ' +
      'Bunny.net video storage/streaming. It\'s currently in early development and is not ' +
      'yet ready for public use, however the goal is to be ready for a beta launch by the ' +
      'end of 2026 or 2027.' +
      '\n\n' +
      'With a astronomically low budget, Stellicast currently plans to focus on earning ' +
      'enough money to upkeep project infrastructure and hosting costs, but I would like ' +
      'to earn some excess revenue to help motivate development and increase the budget. ' +
      'Most of the money donated to my Buy Me A Coffee campaign will be used to pay for ' +
      'Stellicast. If this is something you\'re interested in, please consider donating ' +
      'at https://www.buymeacoffee.com/zytronium.',
    tags: ['TypeScript', 'JavaScript', 'Next.js', 'React', 'TailwindCSS', 'Supabase', 'Video Streaming', 'Bunny.net'],
    links: {
      live: 'https://stellicast.vercel.app/about',
      github: 'https://github.com/zytronium/stellicast'
    },
    image: '/images/project_thumbnails/stellicast.webp'
  },
  {
    id: 'aeroduel',
    title: 'Aeroduel',
    description:
      'Advanced RC aerial combat powered by computer vision, LAN servers, mobile apps, and custom-built RC jets. Fully open-source and built to be modded.',
    fullDescription:
      'Aeroduel was my capstone project at Atlas School that 3 other software engineers ' +
      'and I worked on in December 2025. It combines hardware and software to create ' +
      'an advanced RC aerial dogfight game with real RC planes. Players can ' +
      'register their planes with the mobile app, host a match with the desktop ' +
      'app, join matches on the local network, and compete against other players in ' +
      'a fun, safe, and engaging dogfight. The mobile app is built with React Native, ' +
      'desktop app with Electron and Next.js, and our firmware built in C++ and Python. ' +
      '\n\n' +
      'Cameras mounted onto the planes are used to detect and track the opponent\'s jet, ' +
      'by locking onto lights installed on the enemy plane and sending a "hit" signal ' +
      'to the local game server. The server then sends the updated score in real time ' +
      'to the mobile app for spectators to see. As a stretch goal, we also planned to ' +
      'support FPV camera on the jets, live video feed of these cameras for spectators ' +
      'to watch and replay, screenshots of each hit, and more. ' +
      '\n\n' +
      '• Supports up to 16 planes per match, intentionally limiting the number of planes for safety\n' +
      '• Fully open-source and built to be hacked on\n' +
      '• Works on RC planes, quadcopters, cars, tanks, 1:1 scale mobile surface-to-air missile launcher units, or any other RC vehicles or contraptions',
    tags: ['JavaScript', 'TypeScript', 'Python', 'Next.js', 'React', 'TailwindCSS', 'Electron', 'Aviation', 'Engineering', 'Arduino', 'C++', 'Capstone'],
    links: {
      live: 'https://aeroduel.com/',
      github: 'https://github.com/Aeroduel/'
    },
    image: '/images/project_thumbnails/aeroduel_server.webp'
  },
  {
    id: 'satire-dev-blog',
    title: 'Satire Dev Blog',
    description:
      'My personal satire dev blog with a futuristic theme and a lot of totally ' +
      'good advice, like how to fix bugs with duct tape.',
    fullDescription:
      'This is my own personal dev blog... Or is it? Actually, it\'s my satire ' +
      'dev blog of course. Nothing serious goes here. No advice should be taken ' +
      'literally; in fact, most advice here should be taken as if it were opposite ' +
      'day. I\'ve found I have a knack for satire writing, so I made a website to ' +
      'post my own satire works, by a developer for developers. One of my favorite ' +
      'posts here is "Let Me Be Clear," which has some unique behavior when you ' +
      'open the post. ' +
      '\n\n' +
      'Built with Next.js, React, and TailwindCSS, it uses a custom JSON database ' +
      'to store posts. The blog posts are written in Markdown and rendered as HTML ' +
      'on the client. There\'s also a search bar with fuzzy search that searches by ' +
      'post title, tags, or keywords inside the post itself, much like a search ' +
      'engine. The light/dark mode switch is actually a lamp pull string, which I ' +
      'thought was pretty clever. The website\'s theme is a futuristic futuristic ' +
      'futuristic futuristic - why does my AI autocomplete keep saying futuristic?',
    tags: ['JavaScript', 'Next.js', 'React', 'TailwindCSS', 'Humor', 'Database'],
    links: {
      live: 'https://satire.zytronium.dev/'
    },
    image: '/images/project_thumbnails/satire_dev_blog.webp'
  },
  {
    id: 'star-trek-battle-engine',
    title: 'Star Trek Battle Engine',
    description: 'A Star Trek inspired battle simulator with a web interface, smart CPU opponents, multiplayer battles, and live spectating.',
    fullDescription:
      'Star Trek Battle Engine is a web-based game where players can select one of ' +
      'several cannon ships from the Star Trek universe and battle each other. ' +
      'It\'s a turn-based strategy game with (somewhat) balanced stats from its ' +
      'database of ships, weapons, and defenses. It also has a special bosses ' +
      'database, but we never got around to implementing boss battles. (not YET ' +
      'anyway! I may come back to this project at a later date.)\n\nThe website ' +
      'uses WebSockets to create zero-latency battles with other players and live ' +
      'spectating. It supports 2-player rooms for multiplayer, as well as a ' +
      'tactically smart CPU for singleplayer battles. The key strategy is to take ' +
      'down your opponent\'s shields with shield-heavy weapons such as spacial ' +
      'charges, then finish their hull with hull-heavy weapons such as torpedoes. ' +
      'Some ships even have special hull armor that absorb most of the impact to ' +
      'the hull, making them stronger and more durable during the latter halves of ' +
      'battles.',
    tags: ['JavaScript', 'Express.js', 'Game Dev', 'WebSocket', 'Database', 'SQL', 'Sci-Fi', 'Star Trek'],
    links: {
      github: 'https://github.com/Zytronium/star-trek-battle-sim',
      live: 'https://startrekbattlesim.zytronium.dev/'
    },
    image: '/images/project_thumbnails/stbe.webp'
  },
  {
    id: 'rcon-bot',
    title: 'Pycraft Rcon Bot',
    description: 'A Discord bot using Pycraft Rcon to let Discord users troll on a Minecraft server with orbital strikes, creeper spawns, and more.',
    fullDescription: 'A Discord bot that uses the aforementioned Pycraft Rcon project to allow Discord users to interact with a Minecraft server. Initially just another experiment, it is now primarily used to let Discord friends troll me on my server. It has bot commands like /orbital-blast (targets player with an orbital space laser), /nuke (initiates a nuclear strike on given player), /rtd (rolls the dice and determines what to do based on the total number rolled), /bless (gives a player random overpowered gear), and more.',
    tags: ['Python', 'Discord.py', 'Minecraft', 'Bot', 'Experiment '],
    links: {},
    image: '/images/project_thumbnails/rcon_bot.webp'
  },
  {
    id: 'linx-tipps',
    title: 'Linx TIpps Adn Triks',
    description: 'A satirical website with fake "tips" for Linux users. All jokes, nothing serious!',
    fullDescription: 'A Bootstrap project thrown together in a couple of hours as a joke. Sometimes I have sudden ideas for small projects or experiments and just jump right in. Linx TIpps Adn Triks (a misspelling of "Linux Tips and Tricks") is a satire website showing up "tips and tricks" for new Linux users. However, everything listed is actually a complete joke, most of which would actually be harmful to run. This website trusts that its audience can recognize it as satire and understand that nothing here is intended to be taken as actionable advice or real-world instruction. (While it\s obviously satire, there is a disclaimer shown upon visiting, just to be safe.)',
    tags: ['HTML', 'CSS', 'Bootstrap', 'Satire'],
    links: {
      github: 'https://github.com/Zytronium/LinxTippsAdnTirks',
      live: 'https://zytronium.github.io/LinxTippsAdnTirks/'
    },
    image: '/images/project_thumbnails/linx_tipps.webp'
  },
  {
    id: 'starry-starscape',
    title: 'Starry Starscape',
    description: 'A stellar scene created with HTML, CSS animations, twinkling stars, and shooting stars.',
    fullDescription: 'This experimental project pushes CSS animations to create a beautiful space scene. It was a one-day experiment attempting to create a stellar scene using only HTML elements, CSS, and a bit of JavaScript. CSS animations subtly animate nebulae in the background while certain stars twinkle and dust particles float around the scene. The scene is accompanied by a shooting star sporadically, as well as the occasional meteor shower. If you\'ve visited my developer website in the past, you may recognize this; a slightly modified version of it was previously used as the background for this very webpage. (This project is unrelated to the video game, Starscape.)',
    tags: ['HTML', 'CSS', 'JavaScript', 'Animation', 'Experiment'],
    links: {
      github: 'https://github.com/Zytronium/stars',
      live: 'https://zytronium.github.io/stars/'
    },
    image: '/images/project_thumbnails/stars.webp'
  },
  {
    id: 'sound-canvas',
    title: 'Sound Canvas',
    description: 'A responsive musical website that creates sounds based on cursor position with piano keyboard features.',
    fullDescription: 'Sound Canvas is a responsive musical website that creates musical sounds from a canvas. The Canvas creates a sound that varies in sound and pitch based on where the cursor is. It also has many presets and adjustable frequency settings. The Notes page acts like a piano keyboard, and can even be played with a computer keyboard. Sound Canvas was a one-week three-person project, and is built with HTML, CSS, JavaScript, and Bootstrap.',
    tags: ['JavaScript', 'Web Audio API', 'Bootstrap', 'HTML/CSS'],
    links: {
      github: 'https://github.com/Zytronium/SoundCanvas',
      live: 'https://zytronium.github.io/soundCanvas/'
    },
    image: '/images/project_thumbnails/sound_canvas.webp'
  },
  {
    id: 'useless-facts',
    title: 'Useless Facts Generator',
    description: 'A simple website that generates random facts that will never come in handy.',
    fullDescription: 'Useless Facts Generator is a simple website that gives you a random fact every time you press the button. It has a light and dark theme with a stylish background image that changes with the theme. With almost 200 facts, it feels as if it truly is generating random fun facts on the fly. Most of the fun facts were AI-generated, so take it with a grain of salt, but it\'s not like you\'re going to find anything truly useful here anyway.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Useless', 'Experiment'],
    links: {
      github: 'https://github.com/Zytronium/Useless_Facts_Generator',
      live: 'https://zytronium.github.io/Useless_Facts_Generator/'
    },
    image: '/images/project_thumbnails/useless_facts.webp'
  },
  {
    id: 'internet-admin-panel',
    title: 'Internet Admin Panel',
    description: 'A humorous website that looks like an admin panel for the entire web with fake but funny features.',
    fullDescription: 'This satirical project aims to look like someone accidentally gave everyone access to a secret admin panel controlling the entire internet. The admin panel contains dangerous-looking controls like "Revoke All SSL Certificates" and "Shut Down the Internet". Each button triggers humorous reactions such as fake error messages and warnings or corrupting the user interface, creating an entertaining experience that pokes fun at the complexity of web administration.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Humor'],
    links: {
      github: 'https://github.com/zytronium/InternetAdminPanel',
      live: 'https://zytronium.github.io/InternetAdminPanel/'
    },
    image: '/images/project_thumbnails/iap.webp'
  },
  {
    id: 'faction-nexus',
    title: 'The Faction Nexus',
    description: 'A web hub for Starscape factions and their community with an integrated Discord bot.',
    fullDescription:
      'The Faction Nexus is a 1-year long passion project dedicated to player ' +
      'factions in the Roblox game, Starscape, as well as a Starscape-inspired ' +
      'game, Constellia. The Faction Nexus serves as a central hub for the ' +
      'Starscape and Constellia community, especially their in-game factions. It ' +
      'features faction profiles, news articles, and more. It lets users find ' +
      'information on different factions and alliances and helps users stay up to ' +
      'date with the latest Starscape and Constellia news. Thanks to a partnership ' +
      'with Constellia\'s lead developer, players can actually link their ' +
      'Constellia faction data directly to The Faction Nexus\' database, ' +
      'enabling instant data uploading, easy faction removal, instant data ' +
      'updates, and guaranteed accuracy. ' +
      '\n\n' +
      'The website also features an account system, allowing users to create an ' +
      'account with email and password authentication, with nearly 50 users having ' +
      'accounts by the end of 2025. With an account, users can link their Roblox ' +
      'and Discord accounts to their Faction Nexus account, allowing them to ' +
      'manage their Constellia faction, and (as part of a feature that was almost ' +
      'complete when development ceased) upload and edit their Starscape factions directly ' +
      'on the website securely without filling out a Google form or contacting ' +
      'an admin over Discord.' +
      '\n\n' +
      'While the project was unfortunately never fully completed, ' +
      'users can add their factions to the database, search for factions, set ' +
      'faction relations, and publish news articles. There were also plans for ' +
      'users to be able to create faction treaties or agreements, view a ' +
      'faction relation web auto-generated from these relations, post faction ads, ' +
      'create and advertise events, and more. The Discord bot, if completed, ' +
      'would also allow users to subscribe to news outlets and interact with the ' +
      'platform directly from Discord. The project began on December 11, 2024, and, ' +
      'due to both Starscape and Constellia no longer having an active playerbase, ' +
      'ceased development in December 2025 and moved from thefactionnexus.tech ' +
      'to thefactionnexus.zytronium.dev to save money. As unfortunate as it was to ' +
      'have to cease development, this is my longest continuous project yet (if you ' +
      'don\'t count breaks in development as part of the development time) and ' +
      'I\'m proud of what I accomplished with it while simultaneously doing the ' +
      'best I could on my assignments in coding school.',
    tags: ['Express.js', 'Firebase Auth', 'Firebase Firestore', 'Discord.py', 'Published'],
    links: {
      live: 'https://thefactionnexus.zytronium.dev/home'
    },
    image: '/images/project_thumbnails/tfn.webp'
  },
  {
    id: 'astralis',
    title: 'Astralis',
    description: 'A sci-fi text adventure game where you have to save your universe. Playable on web and Android.',
    fullDescription: 'Astralis is an interactive science-fiction experience set in a foreign universe. Players make choices that affect the story outcome while exploring different planets and encountering alien civilizations while attempting to save their home universe. There are multiple good, bad, and even neutral endings, as well as an easter egg bad ending. Build in a team of 3, the project demonstrates collaboration skills and full-stack development with Firebase integration for the story event storage. The game is available on the web and as an Android app, and the source code is available on GitHub.',
    tags: ['JavaScript', 'Kotlin', 'Firebase', 'HTML/CSS'],
    links: {
      github: 'https://github.com/zytronium/atlas-hack_sprint_adventure',
      live: 'https://zytronium.github.io/atlas-hack_sprint_adventure/',
      itch: 'https://zytronium.itch.io/astralis-text-adventure'
    },
    image: '/images/project_thumbnails/astralis2.webp'
  },
  {
    id: 'pycraft-rcon',
    title: 'Pycraft Rcon',
    description: 'A python project that uses Rcon to remotely run commands on a Minecraft server. Creates fun commands and minigames.',
    fullDescription: 'This Python package provides a powerful interface for controlling Minecraft servers remotely. It includes pre-built functions for common server management tasks and entertaining commands like orbital laser strikes and player teleportation. It\'s perfect for creating custom minigames for a server, and even has a couple minigames built in that you can use, including Deathswap and Nuclear Mayhem, which make for a fun multiplayer experience.',
    tags: ['Python', 'Minecraft', 'Server Management'],
    links: {
      github: 'https://github.com/Zytronium/Pycraft_Rcon'
    },
    image: '/images/project_thumbnails/pycraft_rcon.webp'
  },
  {
    id: 'wormhole',
    title: 'Wormhole to Infinity',
    description: 'Fly through a wormhole with colorful rings manually placed to sync with the beat of a Stranger Things remix. Built in Unity.',
    fullDescription: 'A rhythm-based experience where players fly through a mesmerizing wormhole. Every ring is carefully positioned to match the music, creating a synesthetic experience that blends visuals and audio perfectly.',
    tags: ['Unity', 'Experiment', 'Music', 'Published'],
    links: {
      itch: 'https://zytronium.itch.io/wormhole-2-infinity'
    },
    image: '/images/project_thumbnails/wormhole_to_infinity.gif'
  },
  {
    id: '8bit-racing',
    title: 'Infinite 8-Bit Racing',
    description: 'A retro-style 8-bit mobile racing game where you dodge slower racers, developed in Android Studio in Kotlin.',
    fullDescription: 'Inspired by an old handheld digital racing game I probably got from McDonald\'s when I was a kid, this game challenges players to navigate around other racers in an endless race while maintaining high speeds as if you\'re the Amazon delivery driver at 11:59pm making a same-day delivery. The pixel art style and chiptune-style music create an authentic retro gaming experience. This was my favorite personal project that I developed on and off for a couple of years, and I\'m still proud of it. It still needs some finishing touches before the last update comes out, and I haven\'t worked on it in a year as of the writing of this in November 2025.',
    tags: ['Kotlin', 'Android', 'Game Dev', 'Pixel Art'],
    links: {
      github: 'https://github.com/Zytronium/8Bit_Racing',
      playStore: 'https://play.google.com/store/apps/details?id=com.zytronium.a8bitracing'
    },
    image: '/images/project_thumbnails/8-bit_racing.webp'
  },
  {
    id: 'code-maze',
    title: 'Code Maze',
    description: 'A mobile game with many gamemodes where you navigate mazes, avoid issues, and collect optimizers to win. It was my first large coding project.',
    fullDescription:
      'Code Maze was my first major coding project that helped teach me some of ' +
      'the fundamentals of game development and Android programming. It was a major ' +
      'passion project as well as my final project in Mobile App Development class. ' +
      'In Code Maze, Players navigate through a random hand-made maze (or they can ' +
      'enable experimental procedural maze generation), navigating on the maze tiles, ' +
      'avoiding various harmful and map-altering tiles, such as warnings, errors, ' +
      'glitches, or even tile bombs. The player\'s goal is to collect a certain ' +
      'number of optimizers while avoiding taking too much damage. Damage is measured ' +
      'in issues. Just as collecting enough optimizers allows the player to win, ' +
      'collecting too many issues makes the player loose. The game features 12 ' +
      'difficulty levels and game modes, as well as several game settings to ' +
      'customize the experience.',
    tags: ['Kotlin', 'Android', 'Game Dev', 'Published'],
    links: {
      github: 'https://github.com/Zytronium/CodeMaze',
      playStore: 'https://play.google.com/store/apps/details?id=com.zytronium.CodeMaze'
    },
    image: '/images/project_thumbnails/code_maze.webp'
  }
];
