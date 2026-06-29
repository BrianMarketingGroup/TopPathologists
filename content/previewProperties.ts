export interface PreviewOwner {
  name: string;
  role: string;
}

export interface PreviewReview {
  author: string;
  text: string;
}

export interface PreviewProperty {
  id: number;
  name: string;
  type: string;
  amenityTags: string[];
  rating: number;
  reviewCount: number;
  phone: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  maxOccupancy: number;
  imageUrl: string;
  rank?: number;
  about: string;
  owner: PreviewOwner;
  reviews: PreviewReview[];
}

/**
 * Sample vacation properties for the "What Your Listing Looks Like" preview.
 * [0] is shown as City Spotlight; [1] is shown on the profile page; ranked
 * entries populate the directory list.
 */
export const previewProperties: PreviewProperty[] = [
  {
    id: 1,
    name: "Sunset Cove Cottage",
    type: "Beach House",
    amenityTags: ["Waterfront", "Pool", "Pet Friendly"],
    rating: 5.0,
    reviewCount: 84,
    phone: "(850) 555-0142",
    location: "Destin, FL",
    bedrooms: 4,
    bathrooms: 3,
    maxOccupancy: 10,
    imageUrl: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=400&h=400&fit=crop&q=80",
    about:
      "a stunning beachfront cottage steps from the emerald waters of Destin. Enjoy a private pool, direct beach access, and sweeping Gulf views from every room.",
    owner: { name: "Sarah & Mike Thornton", role: "Property Owners" },
    reviews: [
      { author: "The Chen Family", text: "Absolute paradise — we've booked again for next summer." },
      { author: "Jessica R.", text: "Perfect location, spotlessly clean, the owners were wonderful." },
    ],
  },
  {
    id: 2,
    name: "Blue Ridge Treehouse Retreat",
    type: "Cabin",
    amenityTags: ["Mountain Views", "Hot Tub", "Pet Friendly"],
    rating: 4.9,
    reviewCount: 212,
    phone: "(706) 555-0388",
    location: "Blue Ridge, GA",
    bedrooms: 2,
    bathrooms: 2,
    maxOccupancy: 6,
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop&q=80",
    about:
      "a secluded treehouse cabin nestled in the North Georgia mountains with panoramic ridge views, a private hot tub, and a wraparound deck perfect for stargazing.",
    owner: { name: "Tom & Lisa Hawkins", role: "Property Owners" },
    reviews: [
      { author: "The Patel Family", text: "Most peaceful getaway we've ever had. Truly magical." },
      { author: "David K.", text: "Incredible views, super cozy — already planning our return trip." },
    ],
  },
  {
    id: 3,
    name: "Gulf Breeze Bungalow",
    type: "Beach House",
    amenityTags: ["Gulf Views", "Balcony"],
    rating: 4.8,
    reviewCount: 156,
    phone: "(850) 555-0211",
    location: "Destin, FL",
    bedrooms: 3,
    bathrooms: 2,
    maxOccupancy: 8,
    imageUrl: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=400&h=400&fit=crop&q=80",
    rank: 1,
    about: "a charming bungalow with direct Gulf views and a private balcony just steps from the beach.",
    owner: { name: "Karen Morris", role: "Property Owner" },
    reviews: [
      { author: "Amanda T.", text: "Woke up to the most beautiful sunrise over the Gulf." },
    ],
  },
  {
    id: 4,
    name: "Pelican Perch Condo",
    type: "Condo",
    amenityTags: ["Pool", "Beachfront"],
    rating: 4.7,
    reviewCount: 98,
    phone: "(850) 555-0303",
    location: "Destin, FL",
    bedrooms: 2,
    bathrooms: 2,
    maxOccupancy: 6,
    imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=400&fit=crop&q=80",
    rank: 2,
    about: "a bright beachfront condo with resort-style pool, stunning views, and easy beach access.",
    owner: { name: "James & Carol Reed", role: "Property Owners" },
    reviews: [
      { author: "The Williams Family", text: "Perfect spot, the kids loved the pool." },
    ],
  },
  {
    id: 5,
    name: "Harborlight Lake House",
    type: "Lake House",
    amenityTags: ["Waterfront", "Dock", "Pet Friendly"],
    rating: 4.9,
    reviewCount: 134,
    phone: "(573) 555-0177",
    location: "Lake of the Ozarks, MO",
    bedrooms: 5,
    bathrooms: 3,
    maxOccupancy: 14,
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=400&fit=crop&q=80",
    rank: 3,
    about: "a spacious lakefront retreat with a private dock, fire pit, and breathtaking water views.",
    owner: { name: "Bob & Nancy Sullivan", role: "Property Owners" },
    reviews: [
      { author: "The Johnson Family", text: "Perfect for our big family reunion — booked two years running!" },
    ],
  },
];
