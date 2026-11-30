// School packages shown on /schools.
// DRAFT: names, inclusions and prices are placeholders for the HopeHeart team to confirm.
// Set `price` to a string such as "₹4,999 / month" to show a price; leave it null to show "Price on request".

export type SchoolPackage = {
  id: string;
  name: string;
  forWho: string;
  price: string | null;
  priceNote?: string;
  highlight?: boolean;
  includes: string[];
};

export const schoolPackages: SchoolPackage[] = [
  {
    id: "pilot",
    name: "Pilot",
    forWho: "Try HopeHeart with one class first",
    price: "₹1,999 / month",
    priceNote: "Short trial period",
    includes: [
      "The daily five for every family in one class",
      "Parent registration and support by HopeHeart",
      "A ready-to-send introduction message for parents",
      "A check-in call with your team at the end",
    ],
  },
  {
    id: "preschool",
    name: "Whole preschool",
    forWho: "Every class and every family in your preschool",
    price: "₹1,999 / month",
    priceNote: "Billed per preschool",
    highlight: true,
    includes: [
      "Everything in Pilot, for all classes",
      "Daily stories, games and weekly family ideas, kept up to date",
      "Help introducing HopeHeart at a parent meeting",
      "Priority support on WhatsApp for your staff",
    ],
  },
  {
    id: "group",
    name: "Group",
    forWho: "Several branches or a preschool chain",
    price: "₹1,999 / month",
    priceNote: "Tailored to your branches",
    includes: [
      "Everything in Whole preschool, for every branch",
      "One contact person for all branches",
      "Rollout planned branch by branch",
      "Regular check-ins with your leadership team",
    ],
  },
];

// Common challenges for preschools, and how HopeHeart helps with each.
export const schoolProblems = [
  {
    problem: "Parents feel far from what happens at school",
    answer:
      "Each day, families get five small moments from your preschool to share at home. It is a simple, visible sign of care that keeps your preschool part of family life.",
  },
  {
    problem: "Newsletters and notices go unread",
    answer:
      "HopeHeart is something to do together, not something to read. Each moment takes between 30 seconds and 5 minutes, so busy parents can join in.",
  },
  {
    problem: "Teachers have no time for another programme",
    answer:
      "Your preschool introduces HopeHeart once. We look after the platform, parent registration, support and all the daily content.",
  },
  {
    problem: "Children find it hard to name big feelings",
    answer:
      "The daily check-in lets a child pick one of six feelings. A kind message follows, with a short tip for the grown-up on how to respond.",
  },
  {
    problem: "Families want to help but don’t know where to start",
    answer:
      "Every moment comes ready to use: a breathing pause, a tiny game, a short story about kindness or courage, and a no-prep family idea each week.",
  },
  {
    problem: "Worries about pressure, scores and screen time",
    answer:
      "There are no scores, streaks or rankings. Many moments lead away from the screen, such as a slow family walk or a thank-you note.",
  },
] as const;

// How HopeHeart helps a school, grouped by who benefits.
export const schoolBenefits = [
  {
    id: "school",
    title: "For your preschool",
    tone: "sun",
    points: [
      "A daily touchpoint with every family, from your preschool",
      "A wellbeing offer you can talk about with new parents",
      "Start small with one class, then grow at your pace",
    ],
  },
  {
    id: "teachers",
    title: "For your teachers",
    tone: "leaf",
    points: [
      "Nothing new to plan, run or mark",
      "HopeHeart answers parent questions and sign-up help",
      "A shared language for feelings that teachers can also use in class",
    ],
  },
  {
    id: "families",
    title: "For your families",
    tone: "sky",
    points: [
      "Five short, ready-made moments to share each day",
      "Tips for grown-ups on how to respond to feelings",
      "No scores, no streaks and no pressure",
    ],
  },
] as const;
