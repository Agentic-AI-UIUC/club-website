export interface Person {
  name: string;
  photo?: string;
  linkedin?: string;
}

export interface Seat {
  id: string;
  role: string;
}

export const people: Record<string, Person> = {
  "anirudh-konidala": {
    name: "Anirudh Konidala",
    photo: "/assets/team/anirudh-konidala.png",
    linkedin: "https://www.linkedin.com/in/anirudh-konidala/",
  },
  "syafino-yunalfian": {
    name: "Syafino Yunalfian",
    photo: "/assets/team/syafino-yunalfian.png",
    linkedin: "https://www.linkedin.com/in/syafino-yunalfian/",
  },
  "aadivya-raushan": {
    name: "Aadivya Raushan",
    photo: "/assets/team/aadivya-raushan.png",
    linkedin: "https://www.linkedin.com/in/aadivya-raushan-245264240/",
  },
  "jonah-chiss": {
    name: "Jonah Chiss",
    photo: "/assets/team/jonah-chiss.png",
    linkedin: "https://www.linkedin.com/in/jonah-chiss/",
  },
  "omer-sajid": {
    name: "Omer Sajid",
    photo: "/assets/team/omer-sajid.png",
    linkedin: "https://www.linkedin.com/in/omersajid9/",
  },
  "pranav-palagummi": {
    name: "Pranav Palagummi",
    photo: "/assets/team/pranav-palagummi.jpg",
    linkedin: "https://www.linkedin.com/in/pranavp27/",
  },
  "ekansh-arora": {
    name: "Ekansh Arora",
    photo: "/assets/team/ekansh-arora.jpg",
    linkedin: "https://www.linkedin.com/in/ekansh-arora/",
  },
  "david-song": {
    name: "David Song",
    linkedin: "https://www.linkedin.com/in/jinseop-song/",
  },
  "yue-wu": {
    name: "Yue Wu",
    photo: "/assets/team/yue-wu.jpg",
    linkedin: "https://www.linkedin.com/in/wuyuedev/",
  },
  "thomas-isaac": {
    name: "Thomas Isaac",
    photo: "/assets/team/thomas-isaac.png",
    linkedin: "https://www.linkedin.com/in/thomas-isaac1/",
  },
  "duc-vo": {
    name: "Duc Vo",
    photo: "/assets/team/duc-vo.jpg",
    linkedin: "https://www.linkedin.com/in/ducvo121/",
  },
  "rishabh-bansal": {
    name: "Rishabh Bansal",
    photo: "/assets/team/rishabh-bansal.png",
    linkedin: "https://www.linkedin.com/in/rb-rishabh/",
  },
  "prerak-modi": {
    name: "Prerak Modi",
    photo: "/assets/team/prerak-modi.jpg",
    linkedin: "https://www.linkedin.com/in/prerakmodi/",
  },
  "aslan-wang": {
    name: "Aslan Wang",
    photo: "/assets/team/aslan-wang.png",
    linkedin: "https://www.linkedin.com/in/aslanwang/",
  },
  "aarav-mittal": {
    name: "Aarav Mittal",
    photo: "/assets/team/aarav-mittal.jpg",
    linkedin: "https://www.linkedin.com/in/aaravmittal/",
  },
  "ashleyn-castelino": {
    name: "Ashleyn Castelino",
    photo: "/assets/team/ashleyn-castelino.png",
    linkedin: "https://www.linkedin.com/in/ashleyn-castelino/",
  },
  "yaseen-halabi": {
    name: "Yaseen Halabi",
    photo: "/assets/team/yaseen-halabi.png",
    linkedin: "https://www.linkedin.com/in/yaseenhalabi/",
  },
  "danny-silverstein": {
    name: "Danny Silverstein",
    photo: "/assets/team/danny-silverstein.png",
    linkedin: "https://www.linkedin.com/in/dannysilverstein/",
  },
  "anton-charov": {
    name: "Anton Charov",
    photo: "/assets/team/anton-charov.png",
    linkedin: "https://www.linkedin.com/in/anton-charov/",
  },
  "aaron-wang": {
    name: "Aaron Wang",
  },
};

// Team page order.
export const currentTeam: Seat[] = [
  { id: "anirudh-konidala", role: "President · MTS · PM" },
  { id: "syafino-yunalfian", role: "Board · MTS · PM" },
  { id: "aadivya-raushan", role: "Board · MTS" },
  { id: "jonah-chiss", role: "MTS" },
  { id: "omer-sajid", role: "MTS" },
  { id: "pranav-palagummi", role: "MTS" },
  { id: "ekansh-arora", role: "MTS" },
  { id: "david-song", role: "MTS" },
  { id: "yue-wu", role: "MTS" },
  { id: "thomas-isaac", role: "MTS" },
  { id: "duc-vo", role: "MTS" },
  { id: "rishabh-bansal", role: "MTS" },
  { id: "prerak-modi", role: "MTS" },
  { id: "aslan-wang", role: "MTS" },
  { id: "aarav-mittal", role: "MTS" },
];

export const foundingExec: Seat[] = [
  { id: "ashleyn-castelino", role: "Founder & President" },
  { id: "yaseen-halabi", role: "Co-founder · VP of Education" },
  { id: "danny-silverstein", role: "Co-founder · VP of Education" },
  { id: "aadivya-raushan", role: "VP of Education" },
  { id: "anton-charov", role: "Co-founder · VP of Education" },
  { id: "aaron-wang", role: "VP of Education" },
];

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
