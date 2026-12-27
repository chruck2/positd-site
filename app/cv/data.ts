export type ExperienceItem = {
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string[];
  bullets?: string[];
  note?: string;
};

export type LeadershipItem = {
  role: string;
  organization: string;
  location?: string;
  period: string;
  highlights?: string[];
};

export const CV_DATA = {
  name: "Craig Williams",
  headline: "Founder at Slab Theory LLC",
  location: "Milwaukee, Wisconsin, United States",
  contact: {
    phone: "414.687.1373",
    email: "cfw.williams@gmail.com",
    linkedinLabel: "linkedin.com/in/craig-williams-7a11468",
    linkedinUrl: "https://www.linkedin.com/in/craig-williams-7a11468",
  },
  summary: [
    "Business leader and Yooper transplant living in Milwaukee building cultures supportive of fresh ideas, well managed risk and successful change.",
    "Business experiences range from exciting start ups to multi national public corporations in fields as diverse as marketing to manufacturing to regulated utilities. Consistently thrives by placing people first and building fun rewarding environments that produce powerful business outcomes.",
    "Outside of work: hockey, whitewater canoeing, and supporting the performing arts.",
  ],
  topSkills: ["Oracle", "Integration", "SDLC"],
  certifications: ["ITIL Foundation"],
  experience: [
    {
      role: "Founder",
      organization: "Slab Theory LLC",
      location: "Milwaukee, Wisconsin, United States",
      period: "May 2025 - Present",
      summary: [
        "Founded custom woodworking company specializing in dining tables, epoxy river tables, console tables. Responsible for manufacturing, sales, digital presence and customer management.",
      ],
    },
    {
      role: "IT Leader - Security Operations Team Lead",
      organization: "WEC Energy Group",
      location: "Milwaukee, Wisconsin",
      period: "July 2018 - May 2025",
      summary: [
        "Manager of the IT Security Operations team tasked with dynamically evolving to keep corporate information assets safe from internal and external threats.",
        "Provide leadership, vision and direction. Develop and align team strategy with IT corporate strategy. Architect, promote and communicate process improvements and technology road maps to senior leadership. Manage strategy and execution that lead to effective information management controls that reduce risk from internal and external threats.",
      ],
    },
    {
      role: "IT Leader - Database Administration, Monitoring, Backup & Recovery, Job Scheduling",
      organization: "WEC Energy Group",
      location: "Milwaukee, Wisconsin",
      period: "July 2011 - June 2018",
      summary: [
        "Provide leadership, vision and direction. Develop and align team strategy with IT corporate strategy. Architect, promote and communicate product road maps to senior leadership. Manage strategy and execution that lead to avoided cost and increased capabilities and capacity.",
        "Develop and manage high-skill individuals across infrastructure teams responsible for:",
      ],
      bullets: [
        "Database Administration - building and securing the corporate database environment (Oracle, SQL Server, Sybase).",
        "Enterprise Monitoring - providing forensic, real-time and predictive monitoring and analysis for the IT environment. Enabling Event management & feeding incident management ITIL processes.",
        "Corporate job scheduling - providing automation to enhance business efficiency totaling 2+ million executions per month.",
        "Backup & Recovery operations - responsible for corporate backup and recovery totaling 17 PB of storage spanning multiple data centers and locations.",
      ],
    },
    {
      role: "Database Administrator - Oracle, SQL Server",
      organization: "Modine Manufacturing Company",
      location: "Racine, Wisconsin",
      period: "November 2004 - July 2011",
      summary: [],
    },
    {
      role: "Sr Application Developer",
      organization: "OpenFirst",
      location: "Milwaukee, Wisconsin",
      period: "March 1999 - November 2004",
      summary: [],
      note: "OpenFirst was purchased by Quadgraphics ~2006.",
    },
  ] satisfies ExperienceItem[],
  leadership: [
    {
      role: "UPAF Next Generation Council co-Chair",
      organization: "United Performing Arts Fund",
      location: "Milwaukee, Wisconsin",
      period: "January 2017 - March 2024",
    },
    {
      role: "Vice President, Board of Directors",
      organization: "Present Music",
      location: "Milwaukee, Wisconsin",
      period: "January 2014 - January 2020",
      highlights: [
        "Chair the Audience Development Committee",
        "Member of the Executive Committee",
        "Vice President - Board of Directors",
      ],
    },
    {
      role: "Member, Board of Directors",
      organization: "Knightwind Ensemble",
      period: "July 2014 - June 2018",
    },
  ] satisfies LeadershipItem[],
  education: [
    {
      institution: "Michigan Technological University",
      period: "1990 - 1996",
    },
  ],
};