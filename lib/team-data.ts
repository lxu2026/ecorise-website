export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  photoLabel?: string;
  photoGradient?: string;
};

export const executiveTeam: TeamMember[] = [
  {
    name: "Evan Xu",
    role: "Founder & President",
    bio: "Evan founded EcoRise and cares about environmental education and community building. He leads the organization's vision and partnerships with schools, sponsors, and volunteers.",
    photo: "/images/team/evan-xu-v2.jpg",
  },
  {
    name: "Josh McConkey",
    role: "Vice President of Marketing",
    bio: "Josh handles EcoRise's marketing and brand strategy. He works on outreach campaigns and public engagement to help more people in the community hear about the organization.",
    photo: "/images/team/josh-mcconkey-v7.jpg",
  },
  {
    name: "Shawn Chen",
    role: "Vice President of Operations",
    bio: "Shawn keeps EcoRise programs running day to day. He coordinates schedules, logistics, and session planning so camps and workshops stay organized for students.",
    photo: "/images/team/shawn-chen.jpg",
  },
];

export const directorTeam: TeamMember[] = [
  {
    name: "Andrew Wu",
    role: "Director of Outreach",
    bio: "Andrew leads outreach for EcoRise and connects schools, families, and local partners. He helps more students get involved and builds the organization's presence in the community.",
    photo: "/images/team/andrew-wu.jpg",
  },
  {
    name: "Taksh Chauhan",
    role: "Director of Fundraising",
    bio: "Taksh leads fundraising and sponsor partnerships for EcoRise. He builds relationships with donors to support the organization's programs.",
    photo: "/images/team/taksh-chauhan-v4.jpg",
  },
  {
    name: "Shriya Tiwari",
    role: "Director of Programs",
    bio: "Shriya leads EcoRise programs including Green Dream and Office Hours. She helps students work through environmental projects.",
    photo: "/images/team/shriya-tiwari-v3.jpg",
  },
];

/** Full leadership roster (executives then directors). */
export const coreTeam: TeamMember[] = [...executiveTeam, ...directorTeam];

export const CORE_TEAM_SLOT_COUNT = coreTeam.length;

export const instructors: TeamMember[] = [
  {
    name: "Aakshi Arora",
    role: "Instructor",
    bio: "Passionate about climate education, Aakshi helps students connect environmental concepts to everyday life.",
  },
  {
    name: "Aanya Agarwal",
    role: "Instructor",
    bio: "Aanya inspires young learners through fun environmental activities and projects.",
  },
  {
    name: "Aashi Pandey",
    role: "Instructor",
    bio: "Aashi helps students explore environmental topics through creative learning.",
  },
  {
    name: "Aashita Borikar",
    role: "Instructor",
    bio: "Aashita inspires students to explore sustainability through engaging activities.",
  },
  {
    name: "Abhinav Prabhu",
    role: "Instructor",
    bio: "Abhinav enjoys teaching sustainability through creative learning.",
  },
  {
    name: "Adhirit Chowdhary",
    role: "Instructor",
    bio: "Adhirit encourages students to think critically about sustainability and take action in their communities.",
  },
  {
    name: "Adhrit Krishnamoorthy",
    role: "Instructor",
    bio: "Adhrit inspires young learners through engaging environmental activities and teamwork.",
  },
  {
    name: "Achyut Choudhary",
    role: "Instructor",
    bio: "Achyut makes environmental topics engaging and encourages students to think critically.",
  },
  {
    name: "Aiden Lai",
    role: "Instructor",
    bio: "Aiden believes every student can make a difference through sustainability and teamwork.",
  },
  {
    name: "Akhil Nandakumar",
    role: "Instructor",
    bio: "Akhil enjoys helping students build confidence while learning about the environment.",
  },
  {
    name: "Akshita Vats",
    role: "Instructor",
    bio: "Akshita inspires students to take action through sustainability projects.",
  },
  {
    name: "Arth Parmar",
    role: "Instructor",
    bio: "Arth leads fun, interactive activities that encourage students to explore sustainability.",
  },
  {
    name: "Avani Pujari",
    role: "Instructor",
    bio: "Avani helps students build sustainable habits through engaging, real-world lessons.",
  },
  {
    name: "Bella Borjas",
    role: "Instructor",
    bio: "Bella helps students build confidence while learning about sustainability and the environment.",
  },
  {
    name: "Colin Juhn",
    role: "Instructor",
    bio: "Colin encourages students to learn about the environment through teamwork and interactive lessons.",
  },
  {
    name: "Constanza Davila",
    role: "Instructor",
    bio: "Constanza creates a welcoming space where students explore sustainability with curiosity and confidence.",
  },
  {
    name: "Derek Deng",
    role: "Instructor",
    bio: "Derek enjoys mentoring students and making environmental science fun and accessible.",
  },
  {
    name: "Dheepak Myneni",
    role: "Instructor",
    bio: "Dheepak helps students explore environmental science through engaging lessons and activities.",
  },
  {
    name: "Dino Wang",
    role: "Instructor",
    bio: "Dino enjoys helping students explore environmental science through activities.",
  },
  {
    name: "Ethan Hu",
    role: "Instructor",
    bio: "Ethan is passionate about mentoring young environmental leaders and inspiring future changemakers.",
  },
  {
    name: "Estelle Castaneda",
    role: "Instructor",
    bio: "Estelle encourages students to learn about sustainability through teamwork and creative activities.",
  },
  {
    name: "Gio Ibarra",
    role: "Instructor",
    bio: "Gio creates an inclusive learning environment where students are encouraged to ask questions and share ideas.",
  },
  {
    name: "Hadi Talha",
    role: "Instructor",
    bio: "Hadi helps students explore ecology and conservation through fun lessons.",
  },
  {
    name: "Hannah Che",
    role: "Instructor",
    bio: "Hannah helps students build sustainable habits through fun environmental learning.",
  },
  {
    name: "Imani Lynn",
    role: "Instructor",
    bio: "Imani creates a welcoming environment where students explore sustainability with curiosity.",
  },
  {
    name: "Ishaan Inamdar",
    role: "Instructor",
    bio: "Ishaan inspires students to protect the environment through learning and action.",
  },
  {
    name: "Kamylle Centeno",
    role: "Instructor",
    bio: "Kamylle helps students connect environmental ideas to everyday choices and community action.",
  },
  {
    name: "Krish Garud",
    role: "Instructor",
    bio: "Krish encourages students to grow through teamwork, sustainability, and creative problem-solving.",
  },
  {
    name: "Krizelle Escala",
    role: "Instructor",
    bio: "Krizelle helps students connect environmental concepts to real-world challenges.",
  },
  {
    name: "Leo Xie",
    role: "Instructor",
    bio: "Leo enjoys mentoring students and making environmental topics engaging and accessible.",
  },
  {
    name: "Mannat Chhina",
    role: "Instructor",
    bio: "Mannat helps students connect with nature and understand how everyday choices make a difference.",
  },
  {
    name: "Myrna Jamal",
    role: "Instructor",
    bio: "Myrna inspires students to explore nature and build sustainable habits through interactive lessons.",
  },
  {
    name: "Nandhan Mugilan",
    role: "Instructor",
    bio: "Nandhan inspires students to develop sustainable habits through projects.",
  },
  {
    name: "Navya Sedani",
    role: "Instructor",
    bio: "Navya inspires students to learn about climate change and build sustainable habits.",
  },
  {
    name: "Navaneeth Suresh",
    role: "Instructor",
    bio: "Navaneeth encourages students to explore ecology and conservation through interactive lessons.",
  },
  {
    name: "Nadine Riedel",
    role: "Instructor",
    bio: "Nadine helps students understand environmental challenges and think about solutions they can try.",
  },
  {
    name: "Perlita Chan",
    role: "Instructor",
    bio: "Perlita creates a welcoming environment where students explore sustainability with confidence.",
  },
  {
    name: "Rachel Kim",
    role: "Instructor",
    bio: "Rachel helps students explore sustainability through engaging lessons and activities.",
  },
  {
    name: "Raghunandan Thirthamattur",
    role: "Instructor",
    bio: "Raghunandan encourages students to think critically about environmental challenges and take action.",
  },
  {
    name: "Rashmi Panuganti",
    role: "Instructor",
    bio: "Rashmi encourages students to explore environmental science through creativity and teamwork.",
  },
  {
    name: "Rhea Garud",
    role: "Instructor",
    bio: "Rhea inspires curiosity about nature and sustainable living through engaging activities.",
  },
  {
    name: "Rishi Ravindrakumar",
    role: "Instructor",
    bio: "Rishi helps students connect environmental concepts with real-world challenges.",
  },
  {
    name: "Sahasra Racharla",
    role: "Instructor",
    bio: "Sahasra enjoys helping students learn about sustainability through activities.",
  },
  {
    name: "Sam Coughlin",
    role: "Instructor",
    bio: "Sam helps students grow as environmental leaders through teamwork and creative problem-solving.",
  },
  {
    name: "Siddharth Gajula",
    role: "Instructor",
    bio: "Siddharth inspires students to build sustainable habits through learning and mentorship.",
  },
  {
    name: "Simi Dawani",
    role: "Instructor",
    bio: "Simi inspires students to build greener habits and become future environmental leaders.",
  },
  {
    name: "Sofia Summers",
    role: "Instructor",
    bio: "Sofia encourages students to explore sustainability through creativity, teamwork, and projects.",
  },
  {
    name: "Sophie Foxson",
    role: "Instructor",
    bio: "Sophie creates a welcoming space where students explore sustainability with curiosity and teamwork.",
  },
  {
    name: "Srihan Veesam",
    role: "Instructor",
    bio: "Srihan enjoys mentoring students and helping them become confident environmental leaders.",
  },
  {
    name: "Zainah Haque",
    role: "Instructor",
    bio: "Zainah creates a supportive learning space where students explore sustainability with curiosity.",
  },
];

export const volunteers: TeamMember[] = [
  {
    name: "Adeline Tse",
    role: "Volunteer",
    bio: "Adeline helps EcoRise with photography.",
  },
  {
    name: "Atharv Mishra",
    role: "Volunteer",
    bio: "Atharv helped hand out EcoRise fliers at the Memorial Day parade.",
  },
  {
    name: "Michael Nie",
    role: "Volunteer",
    bio: "Michael shared EcoRise fliers with people in the community during the Memorial Day parade.",
  },
  {
    name: "Yifan Bao",
    role: "Volunteer",
    bio: "Yifan joined the Memorial Day parade crew and helped hand out EcoRise fliers.",
  },
];

export const instructorNames = instructors.map((instructor) => instructor.name);
