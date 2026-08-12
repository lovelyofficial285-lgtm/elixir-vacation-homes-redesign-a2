export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const BRAND = {
  name: "ELIXIR",
  fullName: "Elixir Vacation Homes",
  tagline: "Your Gateway to Dubai's Finest Vacation Homes.",
  email: "info@elixirvacationhomes.com",
  phone: "+971 52 869 8640",
  phoneHref: "+971528698640",
  address: ["Level 12, Rolex Tower", "Sheikh Zayed Road", "Near Financial Metro Station", "Dubai, UAE"],
  experienceYears: "15+",
};

export type GalleryImage = {
  src: string;
  alt: string;
  category: "Apartments" | "Villas" | "Residential" | "Hotel";
  caption: string;
};

// All imagery supplied by Elixir Vacation Homes.
export const GALLERY_IMAGES: GalleryImage[] = [
  { src: "/images/projects/34ce34acee.jpeg", alt: "Elixir vacation home living space with skyline view", category: "Apartments", caption: "Skyline Living Room" },
  { src: "/images/projects/d94fb1a0b1.jpeg", alt: "Elixir vacation home master suite", category: "Villas", caption: "Master Suite" },
  { src: "/images/projects/bc42da1333.jpeg", alt: "Elixir luxury apartment interior", category: "Apartments", caption: "Apartment Interior" },
  { src: "/images/projects/7a49f3f8e1.jpeg", alt: "Elixir luxury villa exterior with private pool", category: "Villas", caption: "Private Pool Villa" },
  { src: "/images/projects/e0996512ee.jpeg", alt: "Elixir residential property dining area", category: "Residential", caption: "Dining Pavilion" },
  { src: "/images/projects/c220b499e6.jpeg", alt: "Elixir hotel lobby and lounge", category: "Hotel", caption: "Hotel Lounge" },
  { src: "/images/projects/bb7571848c.jpeg", alt: "Elixir vacation home terrace at dusk", category: "Villas", caption: "Terrace at Dusk" },
  { src: "/images/projects/77f7c4b9e5.jpeg", alt: "Elixir apartment kitchen with premium finishes", category: "Apartments", caption: "Kitchen Detail" },
  { src: "/images/projects/02a0a2e759.jpeg", alt: "Elixir residential property bedroom", category: "Residential", caption: "Bedroom Suite" },
  { src: "/images/projects/0d32f78617.jpeg", alt: "Elixir hotel suite bathroom", category: "Hotel", caption: "Spa Bathroom" },
  { src: "/images/projects/d5929be5f9.jpeg", alt: "Elixir villa poolside seating area", category: "Villas", caption: "Poolside Seating" },
  { src: "/images/projects/f604257fb9.jpeg", alt: "Elixir apartment balcony with Dubai view", category: "Apartments", caption: "Balcony View" },
  { src: "/images/projects/0d404cbf7e.jpeg", alt: "Elixir residential property living room", category: "Residential", caption: "Living Room" },
];

export const SERVICES = [
  {
    number: "01",
    title: "Luxury Apartments",
    description:
      "Indulge in the epitome of luxury living with our exquisite apartments. Discover elegance, comfort, and sophistication at every turn.",
    image: GALLERY_IMAGES[2].src,
  },
  {
    number: "02",
    title: "Luxury Villas",
    description:
      "Step into unparalleled luxury with our exquisite villas. Experience opulent living, breathtaking views, and unmatched comfort in every detail.",
    image: GALLERY_IMAGES[3].src,
  },
  {
    number: "03",
    title: "Residential Property",
    description:
      "Discover your ideal home in our diverse range of residential properties. From cozy apartments to spacious villas, find comfort, convenience, and a sense of belonging.",
    image: GALLERY_IMAGES[4].src,
  },
  {
    number: "04",
    title: "Hotel",
    description:
      "Experience hospitality at its finest with our luxury hotel. Immerse yourself in comfort, sophistication, and exceptional service, where every stay is a memorable experience.",
    image: GALLERY_IMAGES[5].src,
  },
] as const;

export const FEATURES = [
  {
    number: "01",
    title: "Front Desk Assistance",
    description:
      "Ensure that the front desk is staffed at all times to handle check-ins, checkouts, and address any guest inquiries or issues promptly.",
  },
  {
    number: "02",
    title: "24/7 Concierge Service",
    description:
      "Provide a dedicated concierge service that assists guests with various needs, including travel arrangements, restaurant reservations, and local recommendations.",
  },
  {
    number: "03",
    title: "Security and Safety",
    description:
      "Implement round-the-clock security personnel and surveillance to ensure the safety and well-being of guests.",
  },
  {
    number: "04",
    title: "Room Service",
    description:
      "Offer 24-hour room service, allowing guests to order meals, snacks, or beverages at any time of day or night.",
  },
] as const;

export const PILLARS = [
  {
    number: "01",
    title: "Prime Locations",
    description:
      "Our holiday homes are strategically located to provide you with the best of what each destination has to offer. From breathtaking views to easy access to local attractions, our properties are carefully selected to enhance your overall experience.",
    image: GALLERY_IMAGES[6].src,
  },
  {
    number: "02",
    title: "Luxurious Amenities",
    description:
      "Immerse yourself in the lap of luxury with our thoughtfully curated amenities. From private pools and spa-like bathrooms to fully equipped kitchens and state-of-the-art entertainment systems, we ensure that every aspect of your stay is infused with comfort and style.",
    image: GALLERY_IMAGES[7].src,
  },
  {
    number: "03",
    title: "Personalized Service",
    description:
      "Your satisfaction is our priority. Our dedicated team is committed to making your stay seamless and memorable, offering concierge services, local insights, and a warm welcome that sets the tone for an extraordinary vacation.",
    image: GALLERY_IMAGES[9].src,
  },
] as const;

export const FOUNDER = {
  name: "Gourav Tyagi",
  role: "Founder",
  image: GALLERY_IMAGES[10].src,
  intro:
    "An inordinate and proficient leader with effective management skills in building loyalty through training and motivating staff.",
  quote:
    "Creating benchmarks that drive visibility on an international scale for the hospitality industry.",
  paragraphs: [
    "As we work towards realizing our vision, we remain dedicated to fostering a culture of continuous improvement, innovation and a passion for hospitality.",
    "Together with our guests, partners, and the communities we serve, Elixir Vacation Homes is on a journey towards shaping the future of extraordinary travel experiences.",
  ],
};

export const PREFERRED_SERVICES = [
  "Luxury Apartments",
  "Luxury Villas",
  "Residential Property",
  "Hotel",
  "General Inquiry",
] as const;
