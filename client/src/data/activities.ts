export type Category =
  | "All activities"
  | "Move & play"
  | "Mindful moments"
  | "Big feelings"
  | "Rest & recharge"
  | "Everyday care";

export interface Activity {
  id: string;
  title: string;
  category: Category;
  minutes: number;
  age: string;
  description: string;
  steps: string[];
  caregiverNote: string;
  color: "green" | "lavender" | "blue" | "peach" | "yellow";
  visual: "move" | "breathe" | "sleep" | "feelings" | "kindness" | "food";
}

export const activities: Activity[] = [
  {
    id: "move",
    title: "Reach for the sky",
    category: "Move & play",
    minutes: 3,
    age: "5–10 with an adult",
    description:
      "Stretch, sway, and make a little room to move in a way that feels good to you.",
    steps: [
      "Find a space where you can move comfortably.",
      "Reach your arms up, out, or forward—or imagine your reach from your seat.",
      "Sway gently side to side, or choose another easy movement.",
      "Finish with a small shake of your hands or a quiet pause.",
    ],
    caregiverNote:
      "Stay nearby and let the child choose or skip each movement. Offer seated or smaller-motion options, and make sure the space is clear.",
    color: "green",
    visual: "move",
  },
  {
    id: "breathe",
    title: "Flower breathing",
    category: "Mindful moments",
    minutes: 2,
    age: "5–10 with an adult",
    description:
      "Imagine smelling a flower and letting its petals drift in the breeze.",
    steps: [
      "Picture a flower, or look at one nearby if you like.",
      "Breathe in gently at your own pace, as if noticing its scent.",
      "Breathe out gently, as if the petals are swaying in a breeze.",
      "Repeat only if it feels comfortable, then notice what is around you.",
    ],
    caregiverNote:
      "Keep this gentle and pressure-free: no breath holding, and the child can watch, imagine, or stop at any time. Stop if breathing feels uncomfortable; sitting is fine.",
    color: "lavender",
    visual: "breathe",
  },
  {
    id: "sleep",
    title: "A softer bedtime",
    category: "Rest & recharge",
    minutes: 5,
    age: "5–10 with an adult",
    description:
      "Make a calm, familiar transition toward rest with one small bedtime choice.",
    steps: [
      "Choose a quiet activity, such as a story, soft music, or a cuddle with a favorite toy.",
      "Make the room feel comfortable together, if possible.",
      "Take a moment to say goodnight to one thing from the day.",
      "Settle in with a gentle goodnight routine that works for your family.",
    ],
    caregiverNote:
      "Stay available and follow the child’s comfort and family routine. Offer choices without pressure; a seated story or quiet moment works just as well.",
    color: "blue",
    visual: "sleep",
  },
  {
    id: "feelings",
    title: "Name your feeling",
    category: "Big feelings",
    minutes: 3,
    age: "5–10 with an adult",
    description:
      "Use a word, color, or picture to explore what you might be feeling right now.",
    steps: [
      "Pause and notice what is happening inside, without needing to change it.",
      "Choose a feeling word, a color, or a face that fits—or make up your own.",
      "Share what might have brought that feeling, if you want to.",
      "Think of one kind thing that could help in this moment.",
    ],
    caregiverNote:
      "Listen without correcting or insisting on a label. The child may point, draw, pass, or stay seated; offer your presence and help them find a trusted adult if they ask.",
    color: "peach",
    visual: "feelings",
  },
  {
    id: "kindness",
    title: "A little kindness mission",
    category: "Everyday care",
    minutes: 5,
    age: "5–10 with an adult",
    description:
      "Choose one small, thoughtful action for someone, an animal, or a shared space.",
    steps: [
      "Think of someone or something you would like to be kind to.",
      "Choose a simple mission, like sharing a cheerful note or tidying one shared item.",
      "Check that your idea is safe and welcome, then do it together if needed.",
      "Notice how it felt to offer a little care.",
    ],
    caregiverNote:
      "Help choose an age-appropriate, safe action and supervise any activity involving other people, pets, or objects. The child can adapt it to do seated or choose not to share.",
    color: "yellow",
    visual: "kindness",
  },
  {
    id: "food",
    title: "A rainbow on your plate",
    category: "Everyday care",
    minutes: 5,
    age: "5–10 with an adult",
    description:
      "Notice the different colors and shapes in foods you already have around you.",
    steps: [
      "With an adult, look at foods available for a meal or snack.",
      "Notice their colors, shapes, or textures—there is no need to try anything.",
      "If you like, choose a color to include or draw a pretend rainbow plate.",
      "Enjoy your food in the way that feels comfortable for you.",
    ],
    caregiverNote:
      "An adult should handle food preparation and check ingredient and allergy information. Keep tasting optional, avoid pressure, and adapt the activity to drawing or talking about foods instead.",
    color: "green",
    visual: "food",
  },
];
