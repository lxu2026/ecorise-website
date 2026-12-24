import { currentSponsors, inKindDonors } from "@/lib/homepage-data";

const fundingOrganizationCount = currentSponsors.length + inKindDonors.length;

export const studentsTaughtBreakdown = {
  title: "Students Taught",
  description: "Breakdown of students who have joined EcoRise programs.",
  rows: [
    { program: "Waubonsie Environmental Society Talk", students: "25" },
    { program: "Neuqua Valley Finance Summit", students: "50" },
    { program: "NVeco Talk", students: "25" },
    { program: "Mission Shanti Passion Project Networking Fair", students: "20" },
    { program: "EcoRise Green Dream Challenge", students: "61" },
    { program: "STEMshala Talk", students: "20" },
    { program: "EcoRise Sustainability Camp", students: "112" },
  ],
  totalLabel: "Total",
  total: "313",
} as const;

export const schoolsServedContent = {
  title: "Schools Represented",
  description:
    "Students from 39 schools across the region have participated in EcoRise programs.",
  groups: [
    {
      heading: "7 high schools",
      schools: [
        "Naperville North",
        "Neuqua Valley",
        "Waubonsie Valley",
        "Oswego East",
        "Metea Valley",
        "Secaucus",
        "IMSA",
      ],
    },
    {
      heading: "8 middle schools",
      schools: [
        "Crone",
        "Francis Granger",
        "Gregory",
        "Jefferson",
        "Kennedy",
        "Lincoln",
        "Scullen",
        "Jeffrey C. Still",
      ],
    },
    {
      heading: "21 elementary schools",
      schools: [
        "Arlene Welch",
        "Brookdale",
        "Clow",
        "Cowlishaw",
        "Eichelberger",
        "Fry",
        "Gwendolyn Brooks",
        "Graham",
        "Kendall",
        "Meadow Glens",
        "Naper",
        "Owen",
        "Patterson",
        "Peterson",
        "Ranch View",
        "Spring Brook",
        "Wayne Builta",
        "White Eagle",
        "Wheatland",
        "Wolf's Crossing",
        "Young",
      ],
    },
    {
      heading: "3 private and independent schools",
      schools: [
        "Avery Coonley",
        "DuPage Montessori",
        "University of Chicago Laboratory Schools",
      ],
    },
  ],
} as const;

export const fundingRaisedContent = {
  title: "Funding Raised",
  description:
    "Community support, grants, and sponsorships help EcoRise provide free environmental education programs.",
  totalLabel: `Total Raised from ${fundingOrganizationCount} organizations`,
  total: "$5,100+",
  breakdown: [
    { label: "Monetary Funding", value: "$3,400" },
    { label: "In-kind Donations", value: "$1,700+" },
  ],
  partnersHref: "/sponsors",
  partnersLabel: `All ${fundingOrganizationCount} partners and sponsors`,
} as const;
