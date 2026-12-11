export const nav = [
  { href: "#lineage", label: "Lineage" },
  { href: "#philosophy", label: "Philosophy" },
  { href: "#gallery", label: "Gallery" },
  { href: "#productions", label: "Productions" },
  { href: "#classes", label: "Classes" },
  { href: "#contact", label: "Contact" },
];

export const gurus = [
  {
    name: "Sri T.K. Narayan",
    role: "Founder, 1948",
    img: "/img/tkn-ramgopal.webp",
    pos: "70% 30%",
    facts: [
      "Disciple of Meenakshi Sundaram Pillai & Muthu Kumara Pillai",
      "Directed Tagore's Chitra, Bombay 1947",
      "Principal, Govt. College of Music & Dance, Hyderabad",
    ],
  },
  {
    name: "Smt. Jayalakshmi Narayan",
    role: "Vocalist and Nattuvanar",
    img: "/img/jayalakshmi-1961.webp",
    pos: "55% 40%",
    facts: [
      "Taught for over four decades in Hyderabad",
      "Toured Europe & Russia with Kamala, 1961",
      "Singapore Fine Arts Society, 1976",
    ],
  },
  {
    name: "Smt. Gayathri Keshavan",
    role: "Director",
    img: "/img/gayathri.webp",
    pos: "62% 30%",
    facts: [
      "66+ years as dancer, teacher & composer",
      "Karnataka Kalashree, Govt. of Karnataka 2024",
      "Purandhara Acharya Award 2026",
    ],
  },
  {
    name: "Maithreyi Barve",
    role: "Assistant Director, Bangalore",
    img: "/img/kamakshi-duo.webp",
    pos: "40% 40%",
    facts: [
      "Master's in Bharata Natyam",
      "25 years of teaching",
      "Performed in Mexico, England & Singapore",
    ],
  },
  {
    name: "Mathangi Keshavan",
    role: "Assistant Director, London",
    img: "/img/kamakshi-seated.webp",
    pos: "58% 50%",
    facts: [
      "Master's in Bharatanatyam",
      "Teaches, choreographs & performs in the UK",
      "Daughter & disciple of Gayathri Keshavan",
    ],
  },
];

export const gallery = [
  "kamakshi-solo", "ensemble-color", "duo-leap", "trio-temple", "deity-solo", "basavanna",
  "duo-green", "ensemble-1", "poothana", "orchestra", "trio-pose", "kamakshi-duo",
  "ensemble-3", "andal", "duo-dark", "nimishamba", "ensemble-2", "class-hall-dance",
].map((s) => `/img/${s}.webp`);

export const productions = [
  { name: "Andal Paasuram", year: "2025", img: "andal", yt: "" },
  { name: "Navarasam", year: "70th year", img: "ensemble-color", yt: "" },
  { name: "Samudra Manthan", year: "2022", img: "samudra-manthan", yt: "JAJInIGtckM" },
  { name: "Basavanna", year: "2022", img: "basavanna", yt: "UMQrDKMUQhw" },
  { name: "Ramayanam", year: "2016", img: "ramayanam", yt: "H9JQHlYX47Y" },
  { name: "Kamakshi Amba", year: "2014", img: "kamakshi-duo", yt: "kARs5ZTwHoU" },
  { name: "Poothana Moksham", year: "2014", img: "poothana", yt: "hJw80nnfyQI" },
  { name: "Hari Om Shivam", year: "2012", img: "hari-om-shivam", yt: "cJ1PBemSTxY" },
  { name: "Sant Darshan", year: "2010", img: "sant-darshan", yt: "" },
  { name: "Nimishamba Devi", year: "2006", img: "nimishamba", yt: "" },
];

export const social = [
  { label: "Instagram", href: "https://www.instagram.com/academyofbharatanatyam/" },
  { label: "YouTube", href: "https://www.youtube.com/@maithreyikeshavanbarve127" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100054853596466" },
];
