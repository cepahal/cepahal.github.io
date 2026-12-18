import type { BuildingId } from './campus';

export interface ProjectSection {
  title: string;
  text: string;
  code?: string;
  image?: { src: string; alt: string; caption: string; width: number; height: number };
}

export interface Project {
  id: string;
  title: string;
  type: 'Software' | 'Hardware';
  accent: string;
  summary: string;
  tools: string[];
  cover?: string;
  illustration: 'game' | 'cad' | 'web';
  /** Where the project lives on the campus map; one project per building. */
  building?: BuildingId;
  github?: string;
  demo?: { label: string; href: string };
  sections: ProjectSection[];
}

const illustrationShapes: Record<Project['illustration'], string> = {
  game: '<circle cx="410" cy="74" r="35" fill="#FFEE8C"/><path d="M0 235 100 160 205 235 330 138 500 235V320H0Z" fill="#c6d7b8"/><path d="M0 266 110 203 215 267 360 197 500 270V320H0Z" fill="#95b799"/><rect x="80" y="218" width="330" height="20" rx="4" fill="#b99d79"/><rect x="208" y="139" width="65" height="79" rx="13" fill="#FAF9F6" stroke="#d9ccad" stroke-width="3"/><circle cx="229" cy="164" r="5" fill="#433e35"/><circle cx="251" cy="164" r="5" fill="#433e35"/><path d="M230 184q10 10 20 0" fill="none" stroke="#433e35" stroke-width="3"/><path d="m132 117 7 15 17 2-12 12 3 17-15-8-15 8 3-17-12-12 17-2Z" fill="#FFEE8C"/>',
  cad: '<g stroke="#7c9ec335" stroke-width="1">' + Array.from({ length: 12 }, (_, i) => `<path d="M${i * 45} 0v320M0${i * 30}h500"/>`).join('') + '</g><ellipse cx="255" cy="263" rx="125" ry="20" fill="#433e3518"/><path d="m140 203 110-58 111 56-110 62Z" fill="#d4ddd5" stroke="#637c6d" stroke-width="3"/><path d="M140 203v29l111 56v-25Z" fill="#8ba497"/><path d="M251 263v25l110-58v-29Z" fill="#a9beb0"/><path d="M245 199v-83l54-47" fill="none" stroke="#7C9EC3" stroke-width="27" stroke-linejoin="round"/><circle cx="245" cy="116" r="18" fill="#FAF9F6" stroke="#637c6d" stroke-width="5"/><circle cx="300" cy="69" r="13" fill="#FFEE8C"/><path d="m303 66 33 17m-33-17 18-26" stroke="#637c6d" stroke-width="10" stroke-linecap="round"/>',
  web: '<rect x="62" y="48" width="376" height="225" rx="8" fill="#FAF9F6" stroke="#c3b595" stroke-width="3"/><path d="M62 78h376" stroke="#c3b595" stroke-width="3"/><circle cx="80" cy="63" r="4" fill="#ff6961"/><circle cx="95" cy="63" r="4" fill="#FFEE8C"/><circle cx="110" cy="63" r="4" fill="#80EF80"/><path d="M72 89h356v174H72Z" fill="#FEFBEA"/><rect x="182" y="105" width="136" height="28" fill="#eee4cb" transform="rotate(-2 250 120)"/><text x="250" y="124" text-anchor="middle" fill="#433e35" font-size="15" font-family="Arial" font-weight="bold">PROJECTS</text><rect x="100" y="155" width="86" height="84" fill="#FAF9F6" stroke="#7C9EC3" stroke-width="5"/><rect x="207" y="155" width="86" height="84" fill="#FAF9F6" stroke="#80EF80" stroke-width="5"/><rect x="314" y="155" width="86" height="84" fill="#FAF9F6" stroke="#7C9EC3" stroke-width="5"/><path d="M111 166h64v39h-64Zm107 0h64v39h-64Zm107 0h64v39h-64Z" fill="#e4ddc8"/>',
};

export function projectIllustration(kind: Project['illustration'], detail = false): string {
  const bg = detail ? '#e9e3d5' : '#eee8d6';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 320"><rect width="500" height="320" fill="${bg}"/>${illustrationShapes[kind]}<text x="250" y="306" text-anchor="middle" fill="#726957" font-family="Arial" font-size="10" letter-spacing="2">ILLUSTRATED PLACEHOLDER</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Every project appears in the carousel and journal. Only entries with a building appear on the campus map.
export const projects: Project[] = [
  {
    id: 'keegan', title: 'Keegan', type: 'Software', accent: '#7C9EC3',
    summary: 'An Obsidian plugin and MCP server for searching project code and keeping track of notes.',
    tools: ['Python', 'TypeScript', 'Obsidian', 'Graphify', 'MCP'],
    cover: 'images/keegan.jpg', illustration: 'web', building: 'rubenstein',
    github: 'https://github.com/cepahal/keegan',
    sections: [
      {
        title: 'Project indexing',
        text: 'I built Keegan because I was spending a lot of context just getting an agent oriented in a repo. The Python indexer uses Git’s file list to pick up source files and passes them to Graphify. It caches the graph locally and writes a home page and component notes into Obsidian. The notes point to the relevant source files and symbols, so I can use the same structure when I’m looking through the project myself.',
      },
      {
        title: 'Searching code from an agent',
        text: 'The MCP server takes a project name and question. It searches that project’s graph under a token budget and returns matching symbols, their source locations, and links to the component notes. I use it for questions like where a feature starts and what calls it before opening the files I need.',
      },
      {
        title: 'The Obsidian graph',
        text: 'I made a TypeScript plugin that reads Obsidian’s resolved links and the parent fields in my notes. It uses those relationships to build a 3D graph and groups the notes by area. Notes saved from an agent conversation carry the source chat and timestamp in frontmatter. I can show or hide those notes in the graph while keeping their links and provenance in the vault.',
      },
    ],
  },
  {
    id: 'santaro', title: 'Santaro', type: 'Software', accent: '#7C9EC3',
    summary: 'A Rust MCP server for delegating work between local and hosted models.',
    tools: ['Rust', 'Tokio', 'SQLite', 'MCP'],
    cover: 'images/santaro.jpg', illustration: 'web', building: 'crowell',
    github: 'https://github.com/cepahal/Santaro',
    sections: [
      {
        title: 'Model backends',
        text: 'I built Santaro so any model can delegate to any other model through a configured backend. The model making the request uses the MCP interface, and the model doing the work runs through its own CLI or provider adapter. A request carries the task, working directory, and optional model preference. Santaro builds the subprocess arguments from the backend config and passes the prompt over stdin or as a single argument. I’ve used that path with Codex, Claude Code, Antigravity, and OpenCode with a local Qwen model.',
      },
      {
        title: 'Routing and task state',
        text: 'When I leave model selection to the router, it uses the task category, available usage, and cooldowns to pick a backend. Tokio runs the subprocesses, and SQLite in WAL mode keeps task state and output chunks. I can check a run by its task ID while it’s working. When the runner detects a quota response or an incomplete attempt, it records the reason and tries another eligible backend. Delegation can also nest, with each run tracked separately.',
      },
      {
        title: 'File claims and worktrees',
        text: 'I added expiring leases for file reads, writes, and planned edits. When two tasks want to write the same file in a Git repo, the overlapping task gets an isolated worktree. Santaro can apply clean changes back to the shared checkout and keep a conflicting patch for review. I tested this with two local Qwen subagents editing the same method. One change merged, and the other came back as a conflict I could inspect.',
      },
    ],
  },
  {
    id: 'offhand', title: 'Offhand', type: 'Hardware', accent: '#80EF80',
    summary: 'A gesture-controlled viewer for 3D dental scans, built at HackPrinceton.',
    tools: ['ESP32', 'PAJ7620', 'Python', 'three.js', 'NiiVue', 'Preact', 'TypeScript', 'Node.js'],
    cover: 'images/offhand.jpg', illustration: 'cad', building: 'medicine',
    github: 'https://github.com/cepahal/offhand',
    demo: { label: 'Try it at offhand.health', href: 'https://offhand.health/' },
    sections: [
      {
        title: 'The dental workflow',
        text: 'I talked to dentists around Princeton before the hackathon. One problem they brought up was having to tell an assistant how to move a scan while they were working on a patient. We built Offhand so they could rotate, zoom, and isolate parts of a CBCT scan by moving a hand over a sensor. I built the dental review frontend, set up the gesture board, and processed the demo scans.',
      },
      {
        title: 'Scan processing and rendering',
        text: 'I used Python to convert the ToothFairy2 cases into 16-bit NIfTI volumes and individual GLB meshes. Each case has 28 to 39 separately selectable structures. Three.js draws the meshes, and NiiVue draws the volume slices. Both use the same coordinates in millimeters, so I can store a note with one 3D position and jump back to that point in either view.',
      },
      {
        title: 'Gesture processing',
        text: 'The ESP32 sends PAJ7620 readings to a local Node hub at 20 Hz. The sensor often reports the motion back to your starting position as another gesture. I changed the detector to suppress one return stroke within a window calibrated to the user, then tested it against more than 700 recorded gestures. The number of accidental back and forth moves fell from 141 to 36. I also used a spring for camera motion and a 1.5 second hover to start voice input.',
      },
      {
        title: 'Running the demo',
        text: 'The demo uses public ToothFairy2 scans. I added a keyboard mock that sends events through the same path as the ESP32, so the viewer can run in a browser without the sensor.',
      },
    ],
  },
  {
    id: 'gamegrip', title: 'GameGrip', type: 'Hardware', accent: '#80EF80',
    summary: 'An ESP32 motion strap that turns toys into game controllers. First place at Cube’s Buildathon.',
    tools: ['ESP32', 'MPU6050', 'Python', 'three.js', 'Tailwind CSS', 'GSAP'],
    cover: 'images/gamegrip.jpg', illustration: 'game', building: 'cameron',
    sections: [
      {
        title: 'The controller',
        text: 'I built a strap with an ESP32 and an MPU6050 so we could use a toy as a controller. At Cube’s Buildathon we strapped it onto a toy sword and swung it to play Minecraft. I built the hardware, the swing detector, the calibration site, and the sports demo. We took first place.',
      },
      {
        title: 'Swing detection',
        text: 'I start calibration with the sensor still and take the mean of each gyro axis to estimate its bias. Three practice swings give me a speed threshold and a typical rotation angle. During play, the Python detector subtracts the bias, smooths the angular velocity, and integrates rotation while the sensor is moving. It uses the direction learned during calibration to filter the backswing. A swing fires once the integrated angle reaches a fraction of the practice swing, which lets people swing at different speeds.',
      },
      {
        title: 'Calibration and gameplay',
        text: 'The Python server reads IMU samples over serial and streams the detector’s status to the browser as server-sent events. The Three.js countdown and recording prompts follow those events. The same server gives the baseball and boxing demo a live swing stream after calibration. For the judging demo I used the strap for one player and the keyboard for the other.',
      },
    ],
  },
  {
    id: 'baton', title: 'Baton', type: 'Software', accent: '#7C9EC3',
    summary: 'A workspace for coordinating coding agents, sharing compute, and tracking changes across machines.',
    tools: ['TypeScript', 'Node.js', 'React', 'React Flow', 'Fastify', 'WebSocket', 'Tailscale', 'Qwen', 'Git'],
    cover: 'images/baton.jpg', illustration: 'web', building: 'wilkinson',
    github: 'https://github.com/cepahal/baton',
    sections: [
      {
        title: 'Session streaming and handoffs',
        text: 'I built Baton so I could see the agents working across my machines in one place. A local TypeScript daemon tails Claude Code, Codex, and Cursor session records through separate adapters and normalizes them into one event stream. The React Flow canvas gets updates over WebSocket. I can publish a repo’s sessions to the team canvas and pass a task to another session. Accepting a handoff writes a Markdown prompt and, when attached, a patch into the receiving workspace.',
        image: {
          src: 'images/baton-delegation.jpg',
          width: 800, height: 629,
          alt: 'Baton session canvas with local model runs arranged by delegation layer',
          caption: 'A calculator test run with the child runs visible in the session canvas.',
        },
      },
      {
        title: 'Local command interpretation',
        text: 'I trained a lightweight Qwen model to work as the local system administrator. I wanted it to be able to read a single prompt that mixes something the shell can do, a computer use action, and a task that needs another LLM. I trained it to distinguish those requests and route each part to the shell, the computer use tools, or an agent. The interpreter also checks the permissions assigned to the person who submitted the task before handing off work.',
      },
      {
        title: 'The project file graph',
        text: 'I built a Files view that lays out each folder as a cluster. Inside it, I can see individual files and symbols, with edges for code relationships like imports, calls, and references. The canvas takes live file claims and recent tool calls and uses them to show where an agent has been working. The file an agent stops on is highlighted in red, and files it plans to edit show up in orange.',
        image: {
          src: 'images/baton-file-graph.jpg',
          width: 800, height: 571,
          alt: 'Zoomed Baton file graph showing a Qwen run moving between source files',
          caption: 'A local Qwen run tracing an event through the Baton repo.',
        },
      },
      {
        title: 'Parallel edits and integration',
        text: 'Agents declare their read, write, and intent claims as file leases. I use those claims to show who is about to touch a file and which changes are coming from an isolated Git worktree. In one test I sent two agents to edit the same calculator method. The first patch applied and the second was held as a conflict, with the changes available to review.',
        image: {
          src: 'images/baton-file-claims.jpg',
          width: 800, height: 628,
          alt: 'Baton file claims and integration event log from the calculator test',
          caption: 'The claims log shows when the worktree changes merged and when a patch conflicted.',
        },
      },
      {
        title: 'Shared compute between machines',
        text: 'Baton discovers workers over Tailscale and pairs them with two local approvals. Requests are signed with Ed25519 and carry a nonce and expiration. Both computers mount the shared SMB workspace, so the worker can resolve the project directory locally. The worker runs its own model backend, checks its available resources, and sends task status and file claims back to the canvas.',
      },
    ],
  },
  {
    id: 'zoomout', title: 'ZoomOut', type: 'Software', accent: '#7C9EC3',
    summary: 'A HackNC project that locates a political clip in its full recording.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'FastAPI', 'Gemini'],
    cover: 'images/zoomout.jpg', illustration: 'web', building: 'perkins',
    github: 'https://github.com/cepahal/HackNCQuantro',
    demo: { label: 'Try the live demo', href: 'https://quantro-ten.vercel.app' },
    sections: [
      {
        title: 'Finding the full recording',
        text: 'Four of us built ZoomOut at HackNC. You can paste a link or send one to the iMessage bot. The result shows the matching passage from a longer source and about 30 seconds of context on either side. I built the Next.js frontend, including the homepage, the progress states, and the report.',
      },
      {
        title: 'Transcript alignment',
        text: 'The FastAPI backend uses yt-dlp and FFmpeg to extract audio, then gets a transcript with word timestamps from Gemini. It searches Exa and YouTube for longer recordings and tries to align distinctive word sequences against those candidates. Candidate captions help locate the part of a long recording to fetch. The matching speech and timestamps in that recording are the evidence used in the report.',
      },
      {
        title: 'Showing the match in the report',
        text: 'I built the report around the matched passages, timestamps, and the evidence behind the confidence rating. On the landing page I used Framer Motion to animate the excerpt cards lining up with the source transcript. That’s the same comparison you make when you open a report.',
      },
    ],
  },
  {
    id: 'skynest', title: 'SkyNest RPS', type: 'Software', accent: '#7C9EC3',
    summary: 'An FRC simulator that turns an Onshape assembly into a robot you can run through a timed routine.',
    tools: ['Python', 'PyBullet', 'PyQt5', 'Onshape', 'URDF', 'PyInstaller'],
    cover: 'images/skynest-rps.jpg', illustration: 'cad', building: 'allen',
    github: 'https://github.com/cepahal/SkyNest',
    sections: [
      {
        title: 'Importing the robot from Onshape',
        text: 'I built SkyNest so my FRC team could try several robot layouts during kickoff. In Onshape I give each moving mate a name with the dof_FRC_ prefix. My importer wraps onshape-to-robot and exports a URDF from the assembly. I load that file into PyBullet with the field STL and a game piece, then map the named joints to the simulator’s joint indices.',
      },
      {
        title: 'Running the simulation',
        text: 'In the PyQt5 timeline, each row has an action, target, value, and duration. The simulator steps base moves and turns at 60 Hz and interpolates the targets for revolute and slider joints using PyBullet position control. Intake and outtake use a constraint to attach the game piece at a configured point on the robot and release it at the end of the action.',
      },
      {
        title: 'Preparing field models',
        text: 'Some field exports had enough triangles to crash the renderer, so I decimated the meshes and used a single color for each model. I kept fields under 500,000 faces and aimed for around 100,000 when I could. I packaged the simulator with PyInstaller so everyone on the team could open the same build.',
      },
    ],
  },
  {
    id: 'frc-2026-robot', title: '2026 FRC Robot', type: 'Hardware', accent: '#80EF80',
    summary: 'The 2026 FRC robot I designed and fabricated for Team 4328.',
    tools: ['Onshape', 'CAD', 'Fabrication', 'FRC'],
    cover: 'images/frc-2026-robot.jpg', illustration: 'cad', building: 'wallace-wade',
    demo: { label: 'Open the CAD in Onshape', href: 'https://cad.onshape.com/documents/7fb9db58b37623c19d209d1e/w/192299b39688d4f79864343b/e/6ccd52fcbe62c438319f40db' },
    sections: [
      {
        title: 'Design and fabrication',
        text: 'I built the full Onshape assembly for Team 4328’s 2026 robot and fabricated the robot from that design. The main assemblies in the public CAD are the chassis, front roller intake, center hopper, and turreted shooter. You can open the assembly and hide the bumpers to see where each mechanism fits.',
      },
      {
        title: 'Intake hopper and shooter',
        text: 'The wide front roller intake feeds game pieces into the hopper in the middle of the chassis. The hopper feeds them up to the shooter. I mounted the shooter on a turret that rotates on a ring gear, which gives the shooter its own aiming axis while the drivetrain handles the robot’s position.',
      },
    ],
  },
  {
    id: 'i3t-handoff-dataset', title: 'I3T Handoff Dataset', type: 'Software', accent: '#7C9EC3',
    summary: 'An annotated dataset of objects and grasp conditions for robot handoffs at Duke’s I3T Lab.',
    tools: ['Robotics', 'Computer vision', 'Edge ML', 'Dataset design', 'JSON'],
    cover: 'images/i3t-scene.jpg', illustration: 'cad', building: 'gross',
    github: 'https://github.com/cepahal/I3TProject1Dataset',
    sections: [
      {
        title: 'Collecting the scenes',
        text: 'Tony Sang and I put together 13 scenes with 72 labeled targets for the AR handoff project at Duke’s I3T Lab. We photographed objects from the perspective of a person helping a robot. A scene can have multiple photos and several targets, so we can get examples like a book on a table and a box behind it from the same setup.',
      },
      {
        title: 'The annotation schema',
        text: 'I wrote the JSON format for each scene. Each target gets an ID and a description that identifies it by appearance and position in the image. The annotation records dimensions, orientation, nearby obstacles, and clearance around the object. It also records changes a person could make, like sliding a book 10 centimeters toward an edge to give a gripper room. Those fields describe the geometry of the scene so we can pair it with different robot capabilities.',
      },
      {
        title: 'A labeled scene',
        text: 'This is one of the three targets in S0001. The paperback is flat on a pedestal table, with a puzzle box and flyer stand nearby. I recorded the book’s measured dimensions and the available clearance, then annotated which direction to slide it to expose a graspable edge.',
        code: `{
  "scene_id": "S0001",
  "images": [
    "images/01.jpg",
    "images/02.jpg"
  ],
  "scene_description": "Small black pedestal table in a corner next to a wall, holding a paperback book, a 1000-piece puzzle box, and an upright acrylic flyer stand.",
  "targets": [
    {
      "target_id": "T001",
      "name": "red paperback book",
      "description": "Paperback book titled 'Strange Tastes' (red cover with flame imagery, yellow title text) lying flat and angled diagonally on the black pedestal surface, near the front-left edge, to the left of the blue Springbok puzzle box.",
      "approximate_dimensions_m": {
        "width": 0.15,
        "depth": 0.23,
        "height": 0.03,
        "measurement_type": "measured"
      },
      "orientation": "flat",
      "nearby_obstacles": [
        "Puzzle box to the right of the book",
        "Upright acrylic flyer stand behind the book"
      ],
      "physically_blocked": false,
      "clearance_notes": "Open space on the front and left sides toward the pedestal edge; book is only about 3 cm thick and lies flush on the surface, leaving little to grip from above or the sides.",
      "manipulation_factors": [
        "awkward_orientation",
        "low_side_clearance"
      ],
      "generic_improvement_needed": true,
      "candidate_improvements": [
        {
          "action": "translate_target",
          "direction": "toward_front_of_surface",
          "distance_cm": null,
          "description": "Slide the book toward the front edge so that a strip along one side is exposed for grasping."
        }
      ],
      "other_notes": "Cover is glossy paperback; thin flat object."
    }
  ]
}`,
      },
    ],
  },
  {
    id: 'firststep', title: 'FirstStep', type: 'Software', accent: '#7C9EC3',
    summary: 'An iPhone app for parents of young children that we built for a Duke startup pitch.',
    tools: ['Swift', 'SwiftUI', 'iOS', 'UI design'],
    cover: 'images/firststep.jpg', illustration: 'web', building: 'brodhead',
    github: 'https://github.com/brainnourish/FirstStep',
    sections: [
      {
        title: 'App design and onboarding',
        text: 'Garner built the backend, and I did the flowchart and built the SwiftUI interface. I mapped how a parent gets from onboarding to the Today screen, then into their child’s schedule, milestones, or questions. The Today screen shows the tip of the day, and the schedule and milestone views organize information by age.',
      },
      {
        title: 'SwiftUI navigation',
        text: 'I used a custom tab dock with one selection binding at the root. Each tab has its own NavigationStack, so a parent can switch tabs and come back to the same screen. The inactive stacks stay mounted with hit testing and accessibility turned off. I also built the shared SwiftUI theme so the onboarding screens and the four tabs use the same type and spacing.',
      },
    ],
  },
  {
    id: 'rebloom', title: 'Re:Bloom', type: 'Software', accent: '#7C9EC3',
    summary: 'A Unity puzzle game that moves between a pixel art world and a room with a working CRT.',
    tools: ['Unity', 'C#', 'Game design', 'WebGL'],
    cover: 'images/rebloom.jpg', illustration: 'game', building: 'few',
    demo: { label: 'Play on itch.io', href: 'https://cepahal.itch.io/rebloom' },
    sections: [
      {
        title: 'The game',
        text: 'We made Re:Bloom for TSA Video Game Design in 2026. I programmed the game in Unity and designed the puzzles. The player moves between a pixel art world and a 3D room with a CRT, floppy disks, and a keypad. The puzzles use objects and clues from both spaces.',
      },
      {
        title: 'Rendering the CRT',
        text: 'I used a second Unity camera to render the 2D game into a RenderTexture and mapped that texture onto the CRT mesh. The UVs follow the curved glass, so the game image bends with the screen as you look around the 3D room.',
      },
      {
        title: 'Camera bounds and scrolling',
        text: 'I clamp the 2D camera to the level bounds. It follows the player while they’re near the center, then stops at the edge while the player can still move. On the way back, the player reaches the middle of the screen before the camera starts moving again. You can play the WebGL build on itch.io and press Q to look around the room.',
      },
    ],
  },
  {
    id: 'wizards-tower', title: 'Wizard’s Tower', type: 'Software', accent: '#7C9EC3',
    summary: 'A two player Unity game about escaping a tower together, built for TSA Video Game Design.',
    tools: ['Unity', 'C#', 'Pixel art', 'WebGL'],
    cover: 'images/wizards-tower.jpg', illustration: 'game', building: 'chapel',
    demo: { label: 'Play on itch.io', href: 'https://cepahal.itch.io/wizardstower' },
    sections: [
      {
        title: 'Local cooperative play',
        text: 'I programmed Wizard’s Tower and drew the title screen for our 2024–25 TSA entry. Both players share a keyboard. One uses WASD and the other uses the arrow keys. They start at the top of the tower and work their way down together. I designed the floors around situations where each player has something to do while the other is moving.',
      },
      {
        title: 'Guard movement and visibility',
        text: 'I used Unity’s NavMesh for guard movement between patrol waypoints and for chasing players. A fan of raycasts checks where a guard can see and stops at the first wall. I also used 2D shadow casting on the visible spotlights. Walls cut the light and the guard’s line of sight in the same places, so players can use the lighting to see where they can move.',
      },
      {
        title: 'Playing in the browser',
        text: 'I exported the game to WebGL for itch.io. Fullscreen gives both players the most room to see the floor and the guards.',
      },
    ],
  },
];
