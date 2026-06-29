/**
 * Staffing specialty inventory — the market for this directory.
 *
 * Official "TW List" inventory: 100 specialties grouped by Vertical, ordered
 * by priority. In the apply form a Vertical expands to reveal its Specialties;
 * applicants can also choose "Other" and describe a specialty we don't list yet.
 */

export interface SpecialtyGroup {
  vertical: string; // the grouping shown in the selector
  specialties: string[]; // purchasable specialties under this vertical
}

export const specialtyGroups: SpecialtyGroup[] = [
  {
    vertical: "Executive Search",
    specialties: ["Executive Search"],
  },
  {
    vertical: "Healthcare & Life Sciences",
    specialties: [
      "Physician Recruiting", "Nursing Staffing", "Pharmaceutical Staffing",
      "Biotechnology Staffing", "Clinical Research Staffing", "Medical Device Staffing",
      "Allied Healthcare Staffing", "Behavioral Health Staffing", "Home Health Staffing",
      "Travel Nursing", "Locum Tenens", "Pharmacy Staffing", "Dental Staffing",
      "Veterinary Staffing", "Pharmaceutical & Life Sciences Staffing",
    ],
  },
  {
    vertical: "Technology & Digital",
    specialties: [
      "AI Staffing", "Cybersecurity Staffing", "Software Development Staffing",
      "Data Science Staffing", "Cloud Computing Staffing", "Data Engineering Staffing",
      "DevOps Staffing", "SAP Staffing", "Salesforce Staffing", "ERP Staffing",
      "Telecommunications Staffing", "Product Management Staffing", "IT Infrastructure Staffing",
      "Help Desk Staffing", "Gaming Industry Staffing", "AI & Technology Staffing",
    ],
  },
  {
    vertical: "Legal & Compliance",
    specialties: [
      "Legal Staffing", "Compliance Staffing", "Risk Management Staffing",
      "Contract Management Staffing",
    ],
  },
  {
    vertical: "Accounting, Finance & Insurance",
    specialties: [
      "Accounting & Finance Staffing", "Finance Staffing", "CPA Staffing",
      "Investment Banking Recruiting", "Private Equity Recruiting", "Wealth Management Recruiting",
      "Insurance Staffing", "Actuarial Staffing", "Mortgage Staffing",
    ],
  },
  {
    vertical: "Engineering & Manufacturing",
    specialties: [
      "Engineering Staffing", "Mechanical Engineering Staffing", "Electrical Engineering Staffing",
      "Civil Engineering Staffing", "Semiconductor Staffing", "Robotics Staffing",
      "Manufacturing Staffing", "Industrial Engineering Staffing", "Quality Assurance Staffing",
      "Lean Manufacturing Staffing",
    ],
  },
  {
    vertical: "Aerospace, Defense & Government",
    specialties: [
      "Aerospace & Defense Staffing", "Security Clearance Recruiting", "Government Contractor Staffing",
      "Defense Staffing", "Intelligence Community Staffing", "Aerospace Staffing",
    ],
  },
  {
    vertical: "Energy, Utilities & Infrastructure",
    specialties: [
      "Energy Staffing", "Renewable Energy Staffing", "Solar Staffing", "Wind Energy Staffing",
      "Oil & Gas Staffing", "Utilities Staffing", "Power Generation Staffing", "Nuclear Staffing",
      "Energy & Utilities Staffing",
    ],
  },
  {
    vertical: "Business & Professional Services",
    specialties: [
      "Sales Recruiting", "Human Resources Staffing", "Marketing Staffing",
      "Digital Marketing Staffing", "Public Relations Staffing", "Administrative & Professional Staffing",
      "Customer Service Staffing", "Call Center Staffing", "Fractional Executive Recruiting",
    ],
  },
  {
    vertical: "Construction & Skilled Trades",
    specialties: [
      "Construction Staffing", "Skilled Trades Staffing", "Electrical Trades Staffing",
      "HVAC Staffing", "Plumbing Staffing", "Heavy Equipment Staffing", "Project Management Staffing",
    ],
  },
  {
    vertical: "Logistics, Transportation & Supply Chain",
    specialties: [
      "Supply Chain Staffing", "Logistics Staffing", "Procurement Staffing",
      "Transportation Staffing", "Truck Driver Staffing", "Aviation Staffing",
      "Warehouse Staffing", "Maritime Staffing",
    ],
  },
  {
    vertical: "Hospitality, Retail & Consumer",
    specialties: [
      "Hospitality Staffing", "Restaurant Staffing", "Retail Staffing",
      "Event Staffing", "Luxury Services Staffing", "Sports & Entertainment Staffing",
    ],
  },
];

export const allSpecialties: string[] = specialtyGroups.flatMap((g) => g.specialties);
