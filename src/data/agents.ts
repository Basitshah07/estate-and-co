export interface Agent {
  id: string;
  name: string;
  position: string;
  specialization: string;
  phone: string;
  email: string;
  photo: string;
  photoAlt: string;
  bio: string;
}

/** Fictional demonstration agent profiles. */
export const agents: Agent[] = [
  {
    id: "a1",
    name: "Hamza Tariq",
    position: "Principal Broker",
    specialization: "Luxury villas & DHA",
    phone: "+92 300 0000001",
    email: "hamza@estateandco.example",
    photo: "/images/agent-1.jpg",
    photoAlt: "Portrait of fictional agent Hamza Tariq in a suit",
    bio: "Hamza leads the luxury desk, advising families on villas across DHA, F-7 and Bani Gala with a calm, numbers-first approach.",
  },
  {
    id: "a2",
    name: "Mahnoor Aslam",
    position: "Senior Property Consultant",
    specialization: "Bahria Town & family houses",
    phone: "+92 300 0000002",
    email: "mahnoor@estateandco.example",
    photo: "/images/agent-2.jpg",
    photoAlt: "Portrait of fictional agent Mahnoor Aslam by a window",
    bio: "Mahnoor knows Bahria Town street by street and helps growing families trade up without the stress.",
  },
  {
    id: "a3",
    name: "Usman Khalid",
    position: "Commercial & Apartments Lead",
    specialization: "Apartments & commercial",
    phone: "+92 300 0000003",
    email: "usman@estateandco.example",
    photo: "/images/agent-3.jpg",
    photoAlt: "Portrait of fictional agent Usman Khalid in a suit",
    bio: "Usman guides first-time buyers and investors through apartment and commercial purchases across the twin cities.",
  },
  {
    id: "a4",
    name: "Zainab Raza",
    position: "Leasing Consultant",
    specialization: "Rentals & relocation",
    phone: "+92 300 0000004",
    email: "zainab@estateandco.example",
    photo: "/images/agent-4.jpg",
    photoAlt: "Portrait of fictional agent Zainab Raza smiling",
    bio: "Zainab runs rentals and relocation, matching tenants to homes in E-11, Gulberg Greens and Bahria Town.",
  },
];
