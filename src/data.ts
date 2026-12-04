import { assetRoot } from "./paths";
export type Category = {
  slug: string;
  name: string;
  singular: string;
  intro: string;
};
export const categories: Category[] = [
  {
    slug: "art",
    name: "Art & design",
    singular: "Printmaking",
    intro:
      "Ink, paper, and a second pair of eyes. Visit the worktables where a sketch becomes an edition.",
  },
  {
    slug: "sound",
    name: "Podcasts",
    singular: "Podcasting",
    intro:
      "Pull up a chair in the recording room. Hear the questions, edits, and outtakes behind an episode.",
  },
  {
    slug: "music",
    name: "Music",
    singular: "Music production",
    intro:
      "Follow a track from a pocket recording to the final mix, one listening session at a time.",
  },
  {
    slug: "film",
    name: "Film & video",
    singular: "Filmmaking",
    intro:
      "Find location diaries, rough cuts, and the quiet decisions that shape a moving image.",
  },
  {
    slug: "games",
    name: "Games",
    singular: "Game development",
    intro:
      "Visit small game workshops for playable ideas, pixel studies, and notes from the next build.",
  },
];
export type Post = {
  title: string;
  type: string;
  text: string;
  member?: boolean;
  fullText?: string;
};
export type Creator = {
  id: string;
  name: string;
  category: string;
  image: string;
  alt: string;
  place: string;
  tag: string;
  bio: string;
  posts: Post[];
  tiers: { name: string; price: number; benefit: string }[];
};
export const creators: Creator[] = [
  {
    id: "mira-vale",
    name: "Mira Vale",
    category: "art",
    image: "mira",
    alt: "Mira pulling a blue print in a sunlit workshop",
    place: "The print room",
    tag: "Small editions, ink experiments, and life at the press.",
    bio: "I cut shapes into lino, mix a little too much blue, and pull prints by hand. This is my open worktable, with notes on what the last print taught me.",
    posts: [
      {
        title: "Finding the right blue",
        type: "Process note",
        text: "The first pull came out almost black. For the next proof I added transparent base, rolled the ink thin, and let the paper show through. The blue finally had room to breathe.",
      },
      {
        title: "A tide chart in three layers",
        type: "Workshop",
        text: "Inside the full workshop are three registration proofs, the colour order, and a slow pull from the final block.",
        member: true,
        fullText:
          "I printed the pale water first and taped a paper hinge to the left edge of the board. The middle blue went on after lunch. On the third pass, I shifted the darkest shape the width of a pencil line. That sliver of white became the foam.",
      },
    ],
    tiers: [
      {
        name: "Ink club",
        price: 5,
        benefit: "Monthly print notes and access to the proof archive.",
      },
      {
        name: "Open worktable",
        price: 12,
        benefit: "Everything in Ink club, plus a monthly guided workshop.",
      },
    ],
  },
  {
    id: "room-tone",
    name: "Room Tone",
    category: "sound",
    image: "room",
    alt: "Two podcast hosts at their recording table",
    place: "The listening room",
    tag: "Long conversations about the sounds we live with.",
    bio: "We record conversations with the people who tune pianos, build radios, and listen for birds above the city.",
    posts: [
      {
        title: "Thirty seconds of quiet",
        type: "Recording diary",
        text: "Before each conversation we sit still and record the room. This week the quiet contained a kettle, a passing train, and one surprisingly loud clock.",
      },
      {
        title: "The uncut listening session",
        type: "Bonus episode",
        text: "Our extended conversation with a field recordist includes the sounds that never made it into the final edit.",
        member: true,
        fullText:
          "We began with two recordings of the same stairwell. A soft knock on the handrail carried farther than a shout. Listening back, we kept the silence after the knock so the shape of the room stayed audible.",
      },
    ],
    tiers: [
      {
        name: "Listening seat",
        price: 4,
        benefit: "Extra conversations and the monthly recording diary.",
      },
      {
        name: "Control room",
        price: 9,
        benefit: "Episode transcripts, unused cuts, and Q&A invitations.",
      },
    ],
  },
  {
    id: "osei-north",
    name: "Osei North",
    category: "music",
    image: "osei",
    alt: "An electronic musician at his synthesizers",
    place: "The sound desk",
    tag: "Field recordings and slow-built electronic music.",
    bio: "I build rhythms from street sounds and warm synthesizers. Listen to demos, follow the arrangements, and hear how a track changes.",
    posts: [
      {
        title: "A rhythm from the rain",
        type: "Session notes",
        text: "I looped four drops from a metal awning, pitched the last one down, and played one chord over the whole thing. The pocket was already there.",
      },
      {
        title: "Inside the stem folder",
        type: "Listening session",
        text: "Hear the isolated rhythm and bass layers from the newest piece.",
        member: true,
        fullText:
          "The bass doubles the second droplet and leaves the fourth alone. I muted the pads for eight bars, then brought them back under a high-pass filter. The field recording stays dry so you can still hear the metal.",
      },
    ],
    tiers: [
      {
        name: "First listen",
        price: 6,
        benefit: "Early mixes and a monthly studio letter.",
      },
      {
        name: "Session seat",
        price: 14,
        benefit: "Track breakdowns and annotated arrangements.",
      },
    ],
  },
  {
    id: "june-park",
    name: "June Park",
    category: "film",
    image: "june",
    alt: "An independent filmmaker on location with a camera",
    place: "The cutting room",
    tag: "Short films about ordinary places in changing light.",
    bio: "I carry a small camera and a notebook. My studio is a place for location sketches, rough assemblies, and the stories between shoots.",
    posts: [
      {
        title: "Waiting for the last bus",
        type: "Location diary",
        text: "The shot looked empty until the bus shelter lit up. We stayed another forty minutes and found the opening scene.",
      },
      {
        title: "Two cuts of the same street",
        type: "Editing room",
        text: "Compare two assemblies and follow the edit notes that led to the final sequence.",
        member: true,
        fullText:
          "The first assembly opens on the arrival. The second holds the empty shelter for six seconds, so the bus enters a place the viewer already knows. I chose the second and carried the brake sound across the cut.",
      },
    ],
    tiers: [
      {
        name: "Film circle",
        price: 5,
        benefit: "Location diaries and early screenings.",
      },
      {
        name: "Edit suite",
        price: 10,
        benefit: "Annotated rough cuts and editing sessions.",
      },
    ],
  },
  {
    id: "moss-arcade",
    name: "Moss Arcade",
    category: "games",
    image: "moss",
    alt: "An indie game artist at a small development desk",
    place: "The pixel workshop",
    tag: "Tiny playable worlds with room to wander.",
    bio: "A one-desk game workshop making gentle puzzles about forests and forgotten things. Come see the worlds before they have edges.",
    posts: [
      {
        title: "Making a path feel found",
        type: "Dev diary",
        text: "A row of stones made the turn too obvious. Removing two stones left enough of a trail to invite a curious player across the stream.",
      },
      {
        title: "The greenhouse prototype",
        type: "Build notes",
        text: "Explore the thinking behind the new greenhouse puzzle and see the prototype map.",
        member: true,
        fullText:
          "The greenhouse has three benches and one patch of afternoon light. Turning the middle bench opens the path to a watering can. I moved the first seedling beside its shadow so the light mechanic reads without a text prompt.",
      },
    ],
    tiers: [
      {
        name: "Trailhead",
        price: 3,
        benefit: "Monthly dev diaries and concept sketches.",
      },
      {
        name: "Playtest table",
        price: 8,
        benefit: "Prototype notes and early design reviews.",
      },
    ],
  },
];
export const categoryOf = (c: Creator) =>
  categories.find((cat) => cat.slug === c.category)!;
export const photo = (c: Creator) => assetRoot + "media/" + c.image + ".webp";
export function findCreators(query: string, category = "all") {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return creators.filter(
    (c) =>
      (category === "all" || c.category === category) &&
      words.every((w) =>
        [c.name, c.tag, c.bio, categoryOf(c).name, categoryOf(c).singular]
          .join(" ")
          .toLowerCase()
          .includes(w),
      ),
  );
}
export const features = [
  {
    slug: "publishing",
    name: "Publishing",
    title: "Keep a studio journal.",
    text: "Give each experiment a permanent place. Share a short note between editions or a longer walkthrough when a project is ready.",
    parts: [
      [
        "Post a process note",
        "Describe one decision from your latest session. Readers can follow the work as it develops.",
      ],
      [
        "Build collections",
        "Group related notes into a reading order so a new member can start at the beginning.",
      ],
    ],
    example: "mira-vale",
  },
  {
    slug: "community",
    name: "Community",
    title: "Bring people to the worktable.",
    text: "Invite readers into a focused conversation around a work in progress.",
    parts: [
      [
        "Open a studio thread",
        "Give members one question to think about before the next session.",
      ],
      [
        "Follow the replies",
        "Keep project discussions with the work that inspired them.",
      ],
    ],
    example: "room-tone",
  },
  {
    slug: "memberships",
    name: "Memberships",
    title: "Give your regulars a place.",
    text: "Build a tier around a rhythm you can sustain, from a monthly letter to a guided studio session.",
    parts: [
      [
        "Name the benefit",
        "Tell readers what arrives, how often, and how much it costs.",
      ],
      [
        "Offer a preview",
        "Leave a first post open so visitors can sample the work before choosing a tier.",
      ],
    ],
    example: "osei-north",
  },
  {
    slug: "collections",
    name: "Digital collections",
    title: "Make an edition worth keeping.",
    text: "Gather related pieces into one collection, with clear previews and member access.",
    parts: [
      [
        "Arrange an edition",
        "Start with the story behind a piece, then show the materials and the finished work.",
      ],
      [
        "Share the archive",
        "Give members a single reading shelf for the projects they follow.",
      ],
    ],
    example: "june-park",
  },
  {
    slug: "growth",
    name: "Discovery",
    title: "Help the right readers find you.",
    text: "A studio directory brings visitors from a creative discipline to an individual voice.",
    parts: [
      [
        "Choose your discipline",
        "Group your work with nearby studios so it reaches interested readers.",
      ],
      [
        "Write a studio introduction",
        "A few specific lines about your practice help a visitor decide where to begin.",
      ],
    ],
    example: "moss-arcade",
  },
  {
    slug: "letters",
    name: "Studio letters",
    title: "Write from the studio.",
    text: "Turn a week of scattered experiments into a letter your readers can return to.",
    parts: [
      [
        "Lead with the work",
        "Share one piece in progress and the question it raised.",
      ],
      [
        "Keep a public archive",
        "Let a visitor read a past letter before they explore a membership.",
      ],
    ],
    example: "mira-vale",
  },
];
export const faqs = [
  [
    "Following a studio",
    "How do I find a studio?",
    "Use Find a creator to search a name, discipline, or material. The directory also has filters for each creative category.",
  ],
  [
    "Following a studio",
    "What can I read for free?",
    "Open a studio and select Posts. Public process notes open in full. Member previews show a summary and link to the available tiers.",
  ],
  [
    "Memberships",
    "How does the demo membership work?",
    "Choose a tier and confirm the local preview. Your selection is saved in this browser so you can revisit the member experience. No billing details are collected.",
  ],
  [
    "Memberships",
    "How can I leave a demo tier?",
    "Open the studio’s Membership tab and select Leave demo membership. You can choose a different tier at any time.",
  ],
  [
    "Opening a studio",
    "How do I start a page?",
    "Select Open a studio, choose a working name and creative discipline, then preview your draft. It is saved on this device.",
  ],
  [
    "Opening a studio",
    "Where does my draft go?",
    "Return to Open a studio in the same browser to see or edit your saved draft. All draft content stays on this device.",
  ],
];
