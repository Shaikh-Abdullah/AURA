export interface Service {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  image: string;
  index: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  line1: string;
  line2: string;
  cta: string;
  image: string;
}

export interface PopularService {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#heritage" },
  { label: "Contact", href: "#contact" },
] as const;

export const FOOTER_LINKS = [
  { label: "Home", href: "#" },
  { label: "Contact Us", href: "#contact" },
  { label: "Privacy Policy & Other Policies", href: "#" },
] as const;

export const BRAND = {
  name: "AURA LIVING",
  logotype: "A U R A",
  tagline: "Hospitality At Your Home",
  partner: "Backed by VALTRANS Group",
} as const;

export const MARQUEE_TEXT = "REDEFINING LUXURY LIVING";

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "cleaning",
    eyebrow: "Luxury Service Experience",
    line1: "Elevate Your Home",
    line2: "Discover Our Premier Cleaning Services",
    cta: "Book Now",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
  },
  {
    id: "car-wash",
    eyebrow: "Luxury Service Experience",
    line1: "Drive in Style",
    line2: "Join Our Exclusive Car Wash Membership",
    cta: "Book Now",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1920&q=80",
  },
];

export const ABOUT = {
  eyebrow: "About Us",
  title: "Aura Living",
  titleAccent: "Redefining Luxury Living",
  paragraphs: [
    "Welcome to Aura Living, where luxury meets convenience.",
    "Backed by over two decades of expertise from our parent company, VALTRANS Group, Aura Living is committed to redefining the residential experience with premium home services. From immaculate house cleaning to luxurious pet care and rejuvenating women therapy sessions, our comprehensive range of services is designed to elevate every aspect of your living space.",
  ],
  closing:
    "Join us in embracing a lifestyle of refined living and unparalleled convenience.",
} as const;

export const SERVICES: Service[] = [
  {
    id: "home-cleaning",
    title: "Home Cleaning",
    subtitle:
      "Elevate your living space with meticulous home cleaning services. Experience immaculate cleanliness and pristine elegance in every corner of your residence.",
    price: "From 35 AED/Hour",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
    index: "01",
  },
  {
    id: "car-wash",
    title: "Car Wash",
    subtitle:
      "Experience luxury on wheels with premium car wash services. Expert team, on-demand scheduling, and meticulous attention to detail.",
    price: "Membership starts at 150 AED",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80",
    index: "02",
  },
  {
    id: "pet-sitting",
    title: "Pet Sitting",
    subtitle:
      "Luxurious pet care tailored to your companions. Trusted, attentive service in the comfort of your home.",
    price: "From 55 AED/Hour",
    image:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1200&q=80",
    index: "03",
  },
  {
    id: "massage-therapy",
    title: "Women Massage Therapy",
    subtitle:
      "Rejuvenating therapy sessions designed to restore balance, wellness, and tranquility within your private sanctuary.",
    price: "From 150 AED",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
    index: "04",
  },
];

export const POPULAR_SERVICES: PopularService[] = [
  {
    id: "popular-cleaning",
    label: "Popular Service",
    title: "Home Cleaning",
    description:
      "Elevate your living space with Suite Life's meticulous home cleaning services. Experience immaculate cleanliness and pristine elegance in every corner of your residence.",
    image:
      "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "popular-car-wash",
    label: "Popular Services",
    title: "Car Washing",
    description:
      "Experience luxury on wheels with Suite Life's premium car wash services. Trust our expert team for convenient, on-demand scheduling and meticulous attention to detail, ensuring your vehicle maintains its pristine appearance wherever your journey takes you.",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1400&q=80",
  },
];

export const CONTACT = {
  eyebrow: "Contact Us",
  title: "Experience the Difference",
  description:
    "Ready to experience the Aura Living difference? Get in touch with us today to learn more about our premium home services and how we can elevate your living experience. Whether you have questions, need assistance, or are ready to schedule a service, our friendly team is here to help.",
  bookingLabel: "Info and bookings",
  phoneDisplay: "800 SUITELIFE",
  phoneNumber: "800784835433",
  phoneTel: "800784835433",
} as const;

export const FOOTER_DATA = {
  brand: BRAND.name,
  tagline: BRAND.tagline,
  address: {
    building: "HDS Tower — 27th Floor",
    area: "Cluster F, Jumeirah Lake Towers",
    city: "Dubai, United Arab Emirates",
  },
  support: {
    phone: "800 SUITELIFE",
    phoneAlt: "800 784 835433",
    email: "info@suitelife.ae",
    bookingLabel: "Info and bookings",
  },
  legal: {
    copyright: `© ${new Date().getFullYear()} Aura Living`,
    credit: "by Aura Living Team",
    partner: "A VALTRANS Group Company",
  },
};
