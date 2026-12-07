export type PageKey = "index" | "events" | "projects" | "team" | "join" | "socials";

export interface PageMeta {
  title: string;
  description: string;
}

export const meta: Record<PageKey, PageMeta> = {
  index: {
    title: "Agentic AI @ UIUC | AI solutions built at Illinois",
    description:
      "Student AI consultants at the University of Illinois who ship systems for real clients and run weekly build nights.",
  },
  events: {
    title: "Events | Agentic AI @ UIUC",
    description: "Fall 2026 events: Monday lectures and build nights, plus company talks and recruiting events.",
  },
  projects: {
    title: "Projects | Agentic AI @ UIUC",
    description: "30+ member-built agent projects shipped last semester at UIUC's largest AI club.",
  },
  team: {
    title: "Team | Agentic AI @ UIUC",
    description: "The board, members of technical staff, and founding exec of Agentic AI @ UIUC.",
  },
  join: {
    title: "Join | Agentic AI @ UIUC",
    description: "Join UIUC's largest AI club: Discord and membership signup.",
  },
  socials: {
    title: "Socials | Agentic AI @ UIUC",
    description: "Find Agentic AI @ UIUC on Instagram, Discord, LinkedIn and Linktree.",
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
        { value: "Member-Attend lectures and workshops", label: "Member: attend lectures & workshops" },
        {
          value: "MTS(Project Developer)-Attend lectures and actively participate in projects",
          label: "MTS (Project Developer): lectures + club projects",
        },
        {
          value: "MTS(Open-Source Developer) - Attend lectures and contribute to opensource projects",
          label: "MTS (Open-Source Developer): lectures + open-source projects",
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
  /** Drawn in light colors for a dark background. */
  light?: boolean;
}

export const partnerMarks: Mark[] = [
  { name: "ChatOverflow", src: "/assets/clients/chatoverflow-mark-white.png", alt: "ChatOverflow", light: true },
  { name: "VoiceOS", src: "/assets/clients/voiceos-white.png", alt: "VoiceOS", light: true },
  { name: "Replit", src: "/assets/clients/replit-light.png", alt: "Replit", light: true },
  { name: "Optiver", src: "/assets/clients/optiver.png", alt: "Optiver", light: true },
  { name: "Databricks", src: "/assets/clients/databricks-light.png", alt: "Databricks", light: true },
  { name: "Microsoft Copilot", src: "/assets/clients/copilot-lockup-dark.png", alt: "Microsoft Copilot", light: true },
  { name: "Lovable", src: "/assets/clients/lovable-light.png", alt: "Lovable", light: true },
  { name: "SpaceX xAI", src: "/assets/clients/spacex-xai.png", alt: "SpaceX xAI", light: true },
  { name: "OpenAI", src: "/assets/clients/openai.svg", alt: "OpenAI" },
  { name: "ElevenLabs", src: null, alt: "ElevenLabs" },
];

export interface WorkedAt {
  name: string;
  src: string;
  light?: boolean;
}

export const workedAt: WorkedAt[] = [
  { name: "Brunswick", src: "/assets/devs/brunswick.png" },
  { name: "T-Mobile", src: "/assets/devs/tmobile.png" },
  { name: "VoiceOS", src: "/assets/clients/voiceos-white.png", light: true },
  { name: "Illinois", src: "/assets/devs/illinois.png" },
  { name: "Samsung", src: "/assets/devs/samsung.svg" },
  { name: "NVIDIA", src: "/assets/devs/nvidia.svg" },
  { name: "Snowflake", src: "/assets/devs/snowflake.svg" },
  { name: "IBM", src: "/assets/devs/ibm.svg" },
  { name: "Y Combinator", src: "/assets/devs/ycombinator.svg" },
  { name: "Databricks", src: "/assets/devs/databricks.png" },
  { name: "OpenAI", src: "/assets/devs/openai.svg" },
  { name: "Ericsson", src: "/assets/devs/ericsson.svg" },
  { name: "Epic Games", src: "/assets/devs/epicgames.svg" },
  { name: "Rivian", src: "/assets/devs/rivian.png" },
  { name: "Amazon", src: "/assets/devs/amazon.png" },
  { name: "Palantir", src: "/assets/devs/palantir.svg" },
];
