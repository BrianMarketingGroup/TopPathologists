export interface PreviewTeamMember {
  name: string;
  title: string;
}

export interface PreviewReview {
  author: string;
  text: string;
}

export interface PreviewBusiness {
  id: number;
  name: string;
  categories: string[];
  rating: number;
  reviewCount: number;
  phone: string;
  location: string;
  servingArea: string;
  imageUrl: string;
  rank?: number;
  about: string;
  team: PreviewTeamMember[];
  reviews: PreviewReview[];
}

export const previewBusinesses: PreviewBusiness[] = [
  {
    id: 1,
    name: "Austin Pathology Associates",
    categories: ["Surgical Pathology", "Anatomic Pathology"],
    rating: 5.0,
    reviewCount: 184,
    phone: "(512) 555-0142",
    location: "Austin, TX",
    servingArea: "Austin, TX · 2 locations",
    imageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=400&h=400&fit=crop&q=80",
    about:
      "a leading pathology practice in Austin specializing in surgical pathology and anatomic pathology, serving hospitals and outpatient surgery centers across the region.",
    team: [
      { name: "Dr. Sarah Chen", title: "Board-Certified Pathologist" },
      { name: "Dr. Michael Patel", title: "Pathologist" },
    ],
    reviews: [
      { author: "Dr. Jessica R.", text: "Rapid turnaround on surgical specimens. Dr. Chen is thorough and communicates clearly." },
      { author: "Dr. Tom K.", text: "Best pathology group in Austin — accurate, responsive, and highly professional." },
    ],
  },
  {
    id: 2,
    name: "Lakeside Pathology Group",
    categories: ["Clinical Pathology", "Hematopathology", "Molecular Pathology"],
    rating: 4.9,
    reviewCount: 256,
    phone: "(512) 555-0388",
    location: "Austin, TX",
    servingArea: "Austin, TX · Lake Travis area",
    imageUrl: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400&h=400&fit=crop&q=80",
    rank: 1,
    about:
      "a pathology group specializing in clinical and molecular pathology, serving the Austin metro and surrounding communities for over 15 years.",
    team: [
      { name: "Dr. James Rivera", title: "Board-Certified Pathologist" },
      { name: "Dr. Aisha Osei", title: "Hematopathology Specialist" },
    ],
    reviews: [
      { author: "Dr. Maria S.", text: "Exceptional hematopathology expertise. Dr. Rivera's reports are always thorough and actionable." },
      { author: "Dr. Derek M.", text: "Their molecular pathology capabilities are outstanding — results exactly as promised." },
    ],
  },
  {
    id: 3,
    name: "Capital Dermatopathology",
    categories: ["Dermatopathology", "Surgical Pathology"],
    rating: 4.9,
    reviewCount: 172,
    phone: "(512) 555-0210",
    location: "Austin, TX",
    servingArea: "Austin, TX · North Austin",
    imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&h=400&fit=crop&q=80",
    rank: 2,
    about:
      "a subspecialty pathology practice focused on dermatopathology and skin biopsy interpretation, serving dermatology practices across North Austin.",
    team: [
      { name: "Dr. Priya Anand", title: "Dermatopathologist" },
      { name: "Dr. Tyler Brooks", title: "Pathologist" },
    ],
    reviews: [
      { author: "Dr. Lindsay P.", text: "Fast, accurate skin biopsy reads. My dermatology practice relies on them exclusively." },
      { author: "Dr. Aaron J.", text: "Excellent subspecialty expertise and very accessible for consultations." },
    ],
  },
  {
    id: 4,
    name: "Texas Neuropathology Center",
    categories: ["Neuropathology", "Anatomic Pathology", "Surgical Pathology"],
    rating: 4.8,
    reviewCount: 118,
    phone: "(512) 555-0455",
    location: "Austin, TX",
    servingArea: "Austin, TX · Downtown",
    imageUrl: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=400&fit=crop&q=80",
    rank: 3,
    about:
      "a subspecialty pathology practice focused on neuropathology consultation and intraoperative brain biopsy interpretation in downtown Austin.",
    team: [
      { name: "Dr. Elena Ruiz", title: "Board-Certified Neuropathologist" },
      { name: "Dr. Marcus Webb", title: "Neuropathology Fellow" },
    ],
    reviews: [
      { author: "Dr. Connie H.", text: "Dr. Ruiz's neuropathology reads are exceptional. Invaluable for our neurosurgery program." },
      { author: "Dr. Ben T.", text: "Rapid frozen section reads and always available for complex case discussions." },
    ],
  },
  {
    id: 5,
    name: "Premier Cytopathology Lab",
    categories: ["Cytopathology", "Breast Pathology", "GI Pathology"],
    rating: 4.8,
    reviewCount: 203,
    phone: "(512) 555-0512",
    location: "Austin, TX",
    servingArea: "Austin, TX · South Austin",
    imageUrl: "https://images.unsplash.com/photo-1579154341098-e4e158cc7f55?w=400&h=400&fit=crop&q=80",
    rank: 4,
    about:
      "a cytopathology and subspecialty pathology lab in South Austin known for rapid, accurate FNA and cytology interpretations for oncology and GI practices.",
    team: [
      { name: "Dr. Nina Park", title: "Cytopathologist" },
      { name: "Dr. Carlos Vega", title: "GI Pathology Specialist" },
    ],
    reviews: [
      { author: "Dr. Rachel W.", text: "Our oncology team relies on their FNA reads — couldn't be happier with turnaround time." },
      { author: "Dr. Sam G.", text: "Thorough GI pathology reports and easy to reach for case questions." },
    ],
  },
];
