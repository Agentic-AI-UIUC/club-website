export type PageKey = "index" | "schedule" | "projects" | "team" | "join" | "partners";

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
  join: {
    title: "Join | Agentic AI @ UIUC",
    description:
      "Join UIUC's largest AI club. Come to Monday build nights and sign up as a member or a member of technical staff. All majors are welcome.",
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
  href?: string;
  /** Shows the name beside an icon-only mark. */
  showName?: boolean;
  /** Shrinks or grows a logo against the equal-area size. */
  scale?: number;
}

export const partnerMarks: Mark[] = [
  { name: "Optiver", src: "/assets/clients/optiver.png", alt: "Optiver", light: true, href: "https://optiver.com" },
  { name: "AWS", src: "/assets/clients/aws.svg", alt: "AWS", href: "https://aws.amazon.com" },
  { name: "Databricks", src: "/assets/clients/databricks-light.png", alt: "Databricks", light: true, colorSrc: "/assets/devs/databricks.png", href: "https://databricks.com" },
  { name: "VoiceOS", src: "/assets/clients/voiceos-white.png", alt: "VoiceOS", light: true, href: "https://voiceos.com" },
  { name: "ChatOverflow", src: "/assets/clients/chatoverflow-mark-white.png", alt: "ChatOverflow", light: true, showName: true, scale: 0.5, href: "https://chatoverflow.dev" },
  { name: "OpenAI", src: "/assets/devs/openai.svg", alt: "OpenAI", href: "https://openai.com" },
  { name: "xAI", src: "/assets/clients/xai.svg", alt: "xAI", href: "https://x.ai" },
  { name: "Microsoft Copilot", src: "/assets/clients/copilot-lockup-dark.png", alt: "Microsoft Copilot", light: true, colorSrc: "/assets/clients/copilot-lockup.png", href: "https://www.microsoft.com/copilot" },
  { name: "SpaceX", src: "/assets/clients/spacex.svg", alt: "SpaceX", href: "https://www.spacex.com" },
  { name: "ElevenLabs", src: "/assets/clients/elevenlabs.svg", alt: "ElevenLabs", light: true, href: "https://elevenlabs.io" },
  { name: "Replit", src: "/assets/clients/replit-light.png", alt: "Replit", light: true, href: "https://replit.com" },
  { name: "Lovable", src: "/assets/clients/lovable-light.png", alt: "Lovable", light: true, href: "https://lovable.dev" },
  { name: "Vals AI", src: "/assets/clients/vals-white.png", alt: "Vals AI", light: true, href: "https://www.vals.ai" },
];

export interface WorkedAt {
  name: string;
  src: string;
  light?: boolean;
  href?: string;
  /** Grows a logo past the equal-area size, for stacked marks that read small. */
  scale?: number;
}

export const workedAt: WorkedAt[] = [
  { name: "Amazon", src: "/assets/devs/amazon.png", href: "https://www.amazon.com" },
  { name: "NVIDIA", src: "/assets/devs/nvidia.svg", href: "https://www.nvidia.com" },
  { name: "OpenAI", src: "/assets/devs/openai.svg", href: "https://openai.com" },
  { name: "Databricks", src: "/assets/devs/databricks.png", href: "https://databricks.com" },
  { name: "T-Mobile", src: "/assets/devs/tmobile.png", href: "https://www.t-mobile.com" },
  { name: "Microsoft", src: "/assets/devs/microsoft.svg", href: "https://www.microsoft.com" },
  { name: "Samsung", src: "/assets/devs/samsung.svg", href: "https://www.samsung.com" },
  { name: "John Deere", src: "/assets/devs/johndeere.svg", href: "https://www.deere.com", scale: 1.4 },
  { name: "IBM", src: "/assets/devs/ibm.svg", href: "https://www.ibm.com" },
  { name: "Snowflake", src: "/assets/devs/snowflake.svg", href: "https://www.snowflake.com" },
  { name: "Caterpillar", src: "/assets/devs/caterpillar.svg", href: "https://www.caterpillar.com" },
  { name: "Y Combinator", src: "/assets/devs/ycombinator.svg", href: "https://www.ycombinator.com" },
  { name: "Palantir", src: "/assets/devs/palantir.svg", href: "https://www.palantir.com" },
  { name: "Arcade", src: "/assets/devs/arcade.svg", href: "https://www.arcade.software" },
  { name: "Epic Games", src: "/assets/devs/epicgames.svg", href: "https://www.epicgames.com" },
  { name: "Rivian", src: "/assets/devs/rivian.png", href: "https://rivian.com" },
  { name: "AbbVie", src: "/assets/devs/abbvie.svg", href: "https://www.abbvie.com" },
  { name: "Brunswick", src: "/assets/devs/brunswick.png", href: "https://www.brunswick.com" },
];
