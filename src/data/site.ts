export type PageKey = "index" | "schedule" | "projects" | "team" | "partners";

export interface PageMeta {
  title: string;
  description: string;
}

export const meta: Record<PageKey, PageMeta> = {
  index: {
    title: "Agentic AI @ UIUC | UIUC's largest AI club",
    description:
      "UIUC's largest AI club. Every Monday, students build AI agents on something new: a company's platform or the latest model.",
  },
  schedule: {
    title: "Schedule | Agentic AI @ UIUC",
    description: "Fall 2026 events: Monday build nights around a new AI tool each week, plus talks and recruiting events.",
  },
  projects: {
    title: "Projects | Agentic AI @ UIUC",
    description: "Client projects, the NanoClaw competition and 21 agent projects built by members of Agentic AI @ UIUC.",
  },
  team: {
    title: "Team | Agentic AI @ UIUC",
    description: "The board, members of technical staff, and founding exec of Agentic AI @ UIUC.",
  },
  partners: {
    title: "Partners | Agentic AI @ UIUC",
    description:
      "Host a build night, bring a project for a student team, or recruit at UIUC's largest AI club. ElevenLabs, OpenAI's Student Collective and VoiceOS have collaborated with us.",
  },
};

export const contact = { email: "agenticaiuiuc@gmail.com" };

export const links = {
  discord: "https://discord.gg/PyGcv3VufB",
  instagram: "https://www.instagram.com/agenticaiuiuc/",
  linkedin: "https://www.linkedin.com/company/agentic-ai-uiuc/",
  linktree: "https://linktr.ee/agenticaiuiuc",
  github: "https://github.com/orgs/Agentic-AI-UIUC/repositories",
  githubOpenSource: "https://github.com/orgs/OpenAgents-Illinois/repositories",
};

export interface FormOption {
  value: string;
  label: string;
}

export interface FormField {
  id: string;
  name: string;
  label: string;
  type: "text" | "email" | "select";
  required: boolean;
  placeholder?: string;
  autocomplete?: string;
  options?: FormOption[];
}

export const interestForm = {
  action:
    "https://docs.google.com/forms/d/e/1FAIpQLSdP7zYvn85gYaoUmBA7N0ISmbwy2xSZNMWbFw03sqRao8aJ4Q/formResponse",
  target: "gform-sink",
  fields: [
    { id: "name", name: "entry.1332259574", label: "Name", type: "text", required: true, autocomplete: "name" },
    {
      id: "email",
      name: "entry.688562147",
      label: "Email",
      type: "email",
      required: true,
      placeholder: "netid@illinois.edu",
      autocomplete: "email",
    },
    { id: "major", name: "entry.1487627158", label: "Major", type: "text", required: false },
    {
      id: "position",
      name: "entry.1738427521",
      label: "Interested position",
      type: "select",
      required: true,
      // values must match the Google Form's choices exactly or the answer is dropped
      options: [
        { value: "Member-Attend lectures and workshops", label: "Member: Monday build nights, plus open-source projects if you want" },
        {
          value: "MTS(Project Developer)-Attend lectures and actively participate in projects",
          label: "Member of Technical Staff (MTS): build nights and client projects",
        },
      ],
    },
    { id: "questions", name: "entry.1791381479", label: "Questions? (optional)", type: "text", required: false },
  ] satisfies FormField[],
};

export interface Mark {
  name: string;
  src: string | null;
  alt: string;
  /** Full-color file for the logo strip, where src is a white variant. */
  colorSrc?: string;
  /** Drawn in light colors for a dark background. */
  light?: boolean;
  /** A version for dark tiles, when `src` has dark lettering. */
  darkSrc?: string;
  href?: string;
  /** Shows the name beside an icon-only mark. */
  showName?: boolean;
  /** Shrinks or grows a logo against the equal-area size. */
  scale?: number;
}

export const partnerMarks: Mark[] = [
  { name: "Optiver", src: "/assets/clients/optiver.png", alt: "Optiver", light: true, href: "https://optiver.com" },
  { name: "Databricks", src: "/assets/clients/databricks-light.png", alt: "Databricks", light: true, colorSrc: "/assets/devs/databricks.png", href: "https://databricks.com" },
  { name: "Meta", src: "/assets/clients/meta.svg", darkSrc: "/assets/clients/meta-white.svg", alt: "Meta", href: "https://about.meta.com" },
  { name: "VoiceOS", src: "/assets/clients/voiceos-white.png", alt: "VoiceOS", light: true, href: "https://voiceos.com" },
  { name: "ChatOverflow", src: "/assets/clients/chatoverflow-wordmark.svg", darkSrc: "/assets/clients/chatoverflow-wordmark-white.svg", alt: "ChatOverflow", href: "https://chatoverflow.dev" },
  { name: "OpenAI", src: "/assets/devs/openai.svg", darkSrc: "/assets/clients/openai-wordmark-white.svg", alt: "OpenAI", href: "https://openai.com" },
  { name: "NVIDIA", src: "/assets/devs/nvidia.svg", darkSrc: "/assets/clients/nvidia-white.svg", alt: "NVIDIA", href: "https://www.nvidia.com" },
  { name: "AWS", src: "/assets/clients/aws.svg", darkSrc: "/assets/clients/aws-white.svg", alt: "AWS", href: "https://aws.amazon.com" },
  { name: "SpaceX", src: "/assets/clients/spacex.svg", darkSrc: "/assets/clients/spacex-white.svg", alt: "SpaceX", scale: 1.15, href: "https://www.spacex.com" },
  { name: "Microsoft Copilot", src: "/assets/clients/copilot-lockup-dark.png", alt: "Microsoft Copilot", light: true, colorSrc: "/assets/clients/copilot-lockup.png", href: "https://www.microsoft.com/copilot" },
  { name: "ElevenLabs", src: "/assets/clients/elevenlabs.svg", alt: "ElevenLabs", light: true, href: "https://elevenlabs.io" },
  { name: "Replit", src: "/assets/clients/replit-light.png", alt: "Replit", light: true, href: "https://replit.com" },
  { name: "Lovable", src: "/assets/clients/lovable-light.png", alt: "Lovable", light: true, href: "https://lovable.dev" },
  { name: "Vals AI", src: "/assets/clients/vals-white.png", alt: "Vals AI", light: true, href: "https://www.vals.ai" },
];

export interface PartnerStory {
  /** Names from partnerMarks; more than one when companies came together. */
  names: string[];
  when: string;
  /** The story's own number, shown large; only figures the text already states. */
  stat?: string;
  text: string;
  /** Shown as a card on the Partners page. */
  featured?: boolean;
}

// What each partner did with the club, from the schedule and client work. AWS waits on a confirmed line.
export const partnerStories: PartnerStory[] = [
  {
    names: ["Optiver"],
    when: "Sep 21",
    text: "Recruiters and engineers showed how AI gets used at a research-driven trading firm, then took questions.",
    featured: true,
  },
  {
    names: ["Databricks"],
    when: "Nov 6",
    text: "Ran the Supply Chain Disruptor Hackathon with DSDG, where teams built software that catches supply chain shocks before they spread.",
    featured: true,
  },
  {
    names: ["VoiceOS"],
    when: "Fall 2026",
    text: "Student teams build MCP integrations for VoiceOS, a club client. COO Maksim Liashch also ran a build night with a live Q&A on Nov 16.",
    featured: true,
  },
  {
    names: ["ChatOverflow"],
    when: "Fall 2026",
    text: "Student teams build agent benchmarks for ChatOverflow, a club client.",
  },
  {
    names: ["OpenAI"],
    when: "Oct 26",
    stat: "72 people",
    text: "Kash and Billy from the OpenAI Student Collective demoed Codex Dots at a build night that drew 72 people.",
    featured: true,
  },
  {
    names: ["SpaceX"],
    when: "Sep 3",
    stat: "30 builders",
    text: "Thirty builders made agents on GrokBot, SpaceXAI's agent platform, and demoed them live.",
  },
  {
    names: ["Microsoft Copilot"],
    when: "Oct 12",
    stat: "50 people",
    text: "Supported an open build night with sessions on context engineering and Copilot Studio. Fifty people came.",
    featured: true,
  },
  {
    names: ["ElevenLabs"],
    when: "Nov 30",
    stat: "Up to $897",
    text: "Ran a voice agents mini hackathon, and winners could get up to $897 worth of ElevenLabs each.",
    featured: true,
  },
  {
    names: ["Replit"],
    when: "Nov 6",
    text: "Hosted a build night and networking with CUBE Consulting. Brandon Middleton, Head of Education at Replit, joined.",
  },
  {
    names: ["Lovable"],
    when: "Nov 5",
    text: "Held a build night at the Sunrise Studio, and everyone who came got 100 free Lovable credits.",
  },
  {
    names: ["Vals AI"],
    when: "Sep 8",
    text: "Recruiters and engineers answered questions live.",
  },
];

export interface WorkedAt {
  name: string;
  src: string;
  light?: boolean;
  /** A version for dark tiles, when `src` has dark lettering. */
  darkSrc?: string;
  /** Keeps a light tile in a dark row, for a brand color too dark to read on Coal. */
  paper?: boolean;
  /** On dark tiles, flip a dark mark light with a filter (no dark-tile file exists). */
  darkInvert?: boolean;
  href?: string;
  /** Grows a logo past the equal-area size, for stacked marks that read small. */
  scale?: number;
}

export const workedAt: WorkedAt[] = [
  { name: "Amazon", src: "/assets/devs/amazon.png", darkSrc: "/assets/devs/amazon-white.png", href: "https://www.amazon.com" },
  { name: "NVIDIA", src: "/assets/devs/nvidia.svg", darkSrc: "/assets/clients/nvidia-white.svg", href: "https://www.nvidia.com" },
  { name: "OpenAI", src: "/assets/devs/openai.svg", darkSrc: "/assets/clients/openai-wordmark-white.svg", href: "https://openai.com" },
  { name: "Databricks", src: "/assets/devs/databricks.png", darkSrc: "/assets/clients/databricks-light.png", href: "https://databricks.com" },
  { name: "T-Mobile", src: "/assets/devs/tmobile.png", href: "https://www.t-mobile.com" },
  { name: "Microsoft", src: "/assets/devs/microsoft.svg", darkSrc: "/assets/devs/microsoft-white.svg", href: "https://www.microsoft.com" },
  { name: "Samsung", src: "/assets/devs/samsung.svg", paper: true, href: "https://www.samsung.com" },
  { name: "John Deere", src: "/assets/devs/johndeere.svg", href: "https://www.deere.com", scale: 1.4 },
  { name: "IBM", src: "/assets/devs/ibm.svg", paper: true, href: "https://www.ibm.com" },
  { name: "Snowflake", src: "/assets/devs/snowflake.svg", href: "https://www.snowflake.com" },
  { name: "Caterpillar", src: "/assets/devs/caterpillar.svg", darkSrc: "/assets/devs/caterpillar-white.svg", href: "https://www.caterpillar.com" },
  { name: "Y Combinator", src: "/assets/devs/ycombinator.svg", darkSrc: "/assets/devs/ycombinator-white.svg", href: "https://www.ycombinator.com" },
  { name: "Palantir", src: "/assets/devs/palantir.svg", darkSrc: "/assets/devs/palantir-white.svg", href: "https://www.palantir.com" },
  { name: "Arcade", src: "/assets/devs/arcade.svg", darkInvert: true, href: "https://www.arcade.software" },
  { name: "Epic Games", src: "/assets/devs/epicgames.svg", darkInvert: true, href: "https://www.epicgames.com" },
  { name: "Rivian", src: "/assets/devs/rivian.png", darkSrc: "/assets/devs/rivian-white.png", href: "https://rivian.com" },
  { name: "AbbVie", src: "/assets/devs/abbvie.svg", paper: true, href: "https://www.abbvie.com" },
  { name: "Brunswick", src: "/assets/devs/brunswick.png", darkSrc: "/assets/devs/brunswick-white.png", href: "https://www.brunswick.com" },
];
