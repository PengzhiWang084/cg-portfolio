import type { Capture } from './projects';

export type GameJam = {
  slug: string;
  title: string;
  event: string;
  role: string;
  team: string;
  tags: string[];
  cover: string;
  coverAlt: string;
  video: string;
  summary: string;
  goal: string;
  contributions: { title: string; body: string }[];
  captures: Capture[];
  controls: { key: string; action: string }[];
  url: string;
  credits: string;
};

// Explicit display order. Only projects with confirmed personal contributions are included.
export const gameJams: GameJam[] = [
  {
    slug: 'loop-of-seasons',
    title: 'Loop of Seasons: Magic Seed',
    event: 'GMTK Game Jam 2025',
    role: 'Game & Level Design · Additional Programming',
    team: '3-person team',
    tags: ['Godot', 'Puzzle platformer', 'Seasonal mechanics'],
    cover: 'game-jams/loop-of-seasons.png',
    coverAlt: 'Loop of Seasons: Magic Seed title artwork, with a landscape divided into four seasons.',
    video: 'loopedit.mp4',
    summary: 'One seed, four seasonal abilities. Switch seasons to reshape the route through a puzzle platformer, collect the key and bring the seed to the exit.',
    goal: 'Each season gives the same seed a different use: a spring step and teleport point, a growing summer platform, an autumn bounce, or a winter companion that can cross spikes. Completing a level means finding a way to bring both the key and the seed to the exit.',
    contributions: [
      { title: 'Gameplay mechanics', body: 'Designed all gameplay mechanics, including the four-season cycle and the seed’s seasonal abilities.' },
      { title: 'Levels & completion rules', body: 'Designed the level maps and the conditions for completing each level: collect the key and bring the seed to the exit.' },
      { title: 'Additional programming', body: 'Contributed programming alongside the team’s primary programmer. My principal responsibility was game and level design.' },
    ],
    captures: [
      { image: 'game-jams/loop-gameplay.png', title: 'Inside the game', caption: 'Gameplay image from the team’s public itch.io page.', alt: 'Gameplay screenshot from Loop of Seasons: Magic Seed.' },
      { image: 'game-jams/loop-seasons-guide.png', title: 'Four seasons, four abilities', caption: 'The team’s mechanic guide illustrates teleporting, growing platforms, bouncing and a spike-crossing companion, alongside the key-and-exit objective.', alt: 'Diagram of the spring teleport, summer flower platform, autumn bounce and winter snowman mechanics.' },
    ],
    controls: [
      { key: 'A / D', action: 'Move' }, { key: 'Space', action: 'Jump' },
      { key: 'J', action: 'Plant / recall the seed' }, { key: 'L', action: 'Cycle season' },
      { key: 'R', action: 'Restart the level' },
    ],
    url: 'https://mortyjia.itch.io/loop-of-seasons-magic-seed',
    credits: 'Team project. Art and visual concept: Chenxi Duan. Game and level design: Pengzhi Wang. Programming and systems: Yijia Cheng. Background music: Xinrui Zhang; sound effects: Pixabay. Images are team materials from the public game page; the gameplay recording was supplied for this portfolio. The linked release may include updates made after the jam.',
  },
  {
    slug: 'cram-cheat',
    title: 'Cram & Cheat',
    event: 'GMTK Game Jam 2026',
    role: 'Level Design · Additional Programming',
    team: '4-person team',
    tags: ['Level design', 'Crafting', 'Stealth & time pressure'],
    cover: 'game-jams/cram-cheat.png',
    coverAlt: 'Colorful Cram & Cheat title artwork combining classroom notes, Einstein and science imagery.',
    video: 'cc.mp4',
    summary: 'An exam-room scramble: find answers, carry cheat sheets and get back to your seat before your memory fades, while staying out of the proctor’s sight.',
    goal: 'The game combines short-lived memorized answers with physical cheat sheets and a patrolling proctor. Players move between desks to find answers and return to their seat to write them down before losing what they remembered.',
    contributions: [
      { title: 'Level layout', body: 'Designed the game’s level map as part of a four-person team.' },
      { title: 'Recipes & characters', body: 'Designed the crafting recipes and character roster.' },
      { title: 'Production support', body: 'Documented art requirements and contributed to the itch.io game page.' },
      { title: 'Additional programming', body: 'Implemented parts of the crafting system. My principal responsibility was level design.' },
    ],
    captures: [
      { image: 'game-jams/cram-gameplay.jpg', title: 'Inside the exam room', caption: 'Gameplay image from the team’s public itch.io page.', alt: 'Gameplay screenshot from Cram & Cheat.' },
      { image: 'game-jams/cc1.png', title: 'Electricity & the classroom route', caption: 'Gameplay capture showing electricity answer cards, character stations and the routes between desks.', alt: 'Classroom layout with electricity answer cards, desks marked by lightning, magnet and atom symbols, and the player beside another character.' },
      { image: 'game-jams/cc2.png', title: 'Astronomy under time pressure', caption: 'Gameplay capture showing astronomy, rocket and comet answer cards alongside the classroom layout and remaining time.', alt: 'Angled classroom desks with astronomy, rocket and comet cards, a comet thought bubble above the player and 34 seconds remaining.' },
    ],
    controls: [
      { key: 'W / A / S / D', action: 'Move' },
      { key: 'E', action: 'Interact' }, { key: 'F', action: 'Dash' },
    ],
    url: 'https://fubar0084.itch.io/cram-cheat',
    credits: 'Created by a four-person team, credited on itch.io as FUBAR0084, Hydrogina, 一片方块 and Andy_255. Personal contributions above reflect the work confirmed by Pengzhi Wang. Cover artwork and the original gameplay image come from the public game page; the gameplay video and two additional captures were supplied for this portfolio. The linked release may include updates made after the jam.',
  },
];
