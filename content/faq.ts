export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Who can list on TopPathologists.com?",
    answer:
      "Any licensed pathology practice or pathology lab in the United States may apply. Whether you are a solo pathologist, a group practice, a hospital-based lab, or an independent reference lab, you are welcome to list. We verify each practice before publishing.",
  },
  {
    question: "What does a listing cost?",
    answer:
      "$289 per city, per year — a one-time annual payment. List in as many cities as you serve.",
  },
  {
    question: "What is a Featured Listing?",
    answer:
      "A Featured Listing is our premium placement — only one practice can hold it per city. At $689 (in addition to the $289 base listing), your practice is pinned as a highlighted banner above all other listings in that city. It's the first thing patients and referring physicians see. Additional cities are available at 50% off ($345 each).",
  },
  {
    question: "Can I list in multiple cities?",
    answer:
      "Yes. Many pathology practices and labs serve patients across multiple communities. Each city has its own directory page — list in any city where you actively provide services or where prospective patients and referrers would search for you.",
  },
  {
    question: "When will my listing go live?",
    answer:
      "Listings are typically published within a few business days after approval. During a new directory's pre-launch period, approved listings are held and published when the directory goes live so that all participating practices debut together.",
  },
  {
    question: "What is included in a listing?",
    answer:
      "Every listing includes a dedicated practice profile page, subspecialty and services display, board certification and credentials, contact information, practice description, and your TopPathologists.com recognition badge.",
  },
  {
    question: "Do I receive an award?",
    answer:
      "Yes. Every listed practice receives a custom TopPathologists.com recognition award suitable for display in your office or lab — a tangible credential that builds trust with patients and referring physicians.",
  },
  {
    question: "What is the Awards & Recognition Dinner?",
    answer:
      "The Awards & Recognition Dinner is an exclusive annual event celebrating the practices featured on TopPathologists.com. It brings together recognized practices, industry professionals, and invited guests to celebrate excellence in patient care. Each listing includes an invitation for your practice, with the event schedule and location announced in advance.",
  },
  {
    question: "Can I cancel?",
    answer:
      "Listings are annual. Once your listing is confirmed, the fee is non-refundable for the current term. You may cancel auto-renewal at any time before the next annual cycle.",
  },
];

export const howItWorksFaqItems: FaqItem[] = [
  faqItems[0],
  faqItems[2],
  faqItems[5],
  faqItems[6],
];
