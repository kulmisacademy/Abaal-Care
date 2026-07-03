export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  description: string;
  shortDescription: string;
  category: string;
  image: string;
  rating: number;
  inStock: boolean;
  featured?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  image: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const CATEGORIES = [
  "All",
  "Vitamins",
  "Minerals",
  "Sports Nutrition",
  "Beauty Supplements",
  "Immune Support",
  "Wellness",
  "Gummies",
];

export const BRANDS = [
  { name: "NOW Foods", logo: "NOW" },
  { name: "Nature's Bounty", logo: "NB" },
  { name: "Nature's Truth", logo: "NT" },
  { name: "New Leaf", logo: "NL" },
  { name: "Six Star", logo: "6S" },
  { name: "21st Century", logo: "21" },
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Biotin+ Zinc & Selenium",
    brand: "New Leaf",
    price: 28,
    description:
      "High strength 12,000µg Biotin with Zinc and Selenium. Supports healthy hair, skin, and nails. 180 vegan tablets, lab tested.",
    shortDescription: "Hair, skin & nails — 180 tablets.",
    category: "Beauty Supplements",
    image: "/products/biotin-zinc-selenium.jpg",
    rating: 5,
    inStock: true,
    featured: true,
  },
  {
    id: "2",
    name: "Testosterone Booster",
    brand: "Six Star",
    price: 42,
    description:
      "Increases active testosterone in just 7 days. Contains 386mg Rhodiola extract and 100mg Boron citrate. 60 caplets.",
    shortDescription: "Boost strength & performance — 60 caplets.",
    category: "Sports Nutrition",
    image: "/products/testosterone-booster.jpg",
    rating: 5,
    inStock: true,
    featured: true,
  },
  {
    id: "3",
    name: "Zinc 50mg",
    brand: "Nature's Bounty",
    price: 18,
    description:
      "Supports immune system function and testosterone production. Helps wound healing and muscle growth. 100 caplets.",
    shortDescription: "Immune & hormone support — 100 caplets.",
    category: "Minerals",
    image: "/products/zinc-50mg.jpg",
    rating: 5,
    inStock: true,
    featured: true,
  },
  {
    id: "4",
    name: "L-Arginine 500mg",
    brand: "NOW Foods",
    price: 22,
    description:
      "Amino acid that supports male vitality, testosterone levels, and muscle growth. 100 vegetarian capsules.",
    shortDescription: "Amino acid for vitality — 100 caps.",
    category: "Sports Nutrition",
    image: "/products/l-arginine.jpg",
    rating: 5,
    inStock: true,
    featured: true,
  },
  {
    id: "5",
    name: "Omega-3 Fish Oil",
    brand: "NOW Foods",
    price: 26,
    description:
      "Molecularly distilled fish oil with 180 EPA / 120 DHA per softgel. Supports heart, brain, and eye health. 100 softgels.",
    shortDescription: "Heart & brain health — 100 softgels.",
    category: "Wellness",
    image: "/products/omega-3.jpg",
    rating: 5,
    inStock: true,
  },
  {
    id: "6",
    name: "Cal-Mag-Zinc",
    brand: "Nature's Bounty",
    price: 20,
    description:
      "Calcium, Magnesium, and Zinc mineral supplement. Supports bones, teeth, sleep, and immunity. 100 coated caplets.",
    shortDescription: "Bones, sleep & immunity — 100 caplets.",
    category: "Minerals",
    image: "/products/cal-mag-zinc.jpg",
    rating: 5,
    inStock: true,
  },
  {
    id: "7",
    name: "Biotin 10,000mcg",
    brand: "21st Century",
    price: 16,
    description:
      "Hair, skin & nail support. Gluten free, non-GMO vitamin supplement. 120 tablets.",
    shortDescription: "Hair, skin & nails — 120 tablets.",
    category: "Beauty Supplements",
    image: "/products/biotin-10000.jpg",
    rating: 5,
    inStock: true,
  },
  {
    id: "8",
    name: "Magnesium Glycinate",
    brand: "New Leaf",
    price: 30,
    description:
      "High absorption magnesium for healthy sleep, muscle recovery, and heart health. Vegan, lab tested. 120 capsules.",
    shortDescription: "Sleep & muscle recovery — 120 caps.",
    category: "Minerals",
    image: "/products/magnesium-glycinate.jpg",
    rating: 5,
    inStock: true,
  },
  {
    id: "9",
    name: "Biotin Gummies",
    brand: "Nature's Truth",
    price: 24,
    description:
      "Hair, skin & nails biotin gummies. 2,500 mcg per serving. Non-GMO, gluten free, vegan. 80 gummies.",
    shortDescription: "Delicious biotin gummies — 80 count.",
    category: "Gummies",
    image: "/products/biotin-gummies.jpg",
    rating: 5,
    inStock: true,
  },
  {
    id: "10",
    name: "Ashwagandha Gummies",
    brand: "Nature's Truth",
    price: 26,
    description:
      "Restore & unwind ashwagandha gummies with tropical flavor. Reduces stress, improves sleep. 60 gummies.",
    shortDescription: "Stress relief gummies — 60 count.",
    category: "Gummies",
    image: "/products/ashwagandha-gummies.jpg",
    rating: 5,
    inStock: true,
  },
  {
    id: "11",
    name: "Collagen Peptides Gummies",
    brand: "Nature's Truth",
    price: 28,
    description:
      "Type 1 + 3 collagen gummies for skin beauty, hair nourishment, and radiant complexion. 60 gummies.",
    shortDescription: "Skin & hair collagen — 60 gummies.",
    category: "Gummies",
    image: "/products/collagen-gummies.jpg",
    rating: 5,
    inStock: true,
  },
  {
    id: "12",
    name: "Vitamin C + Zinc Gummies",
    brand: "Nature's Truth",
    price: 22,
    description:
      "Immune support with delicious lemon flavor. Builds skin, heals wounds, fights oxidative stress. 60 gummies.",
    shortDescription: "Immune support gummies — 60 count.",
    category: "Immune Support",
    image: "/products/c-zinc-gummies.jpg",
    rating: 5,
    inStock: true,
  },
  {
    id: "13",
    name: "Tongkat Ali 400mg",
    brand: "Bio Protection",
    price: 35,
    description:
      "Maximum strength Tongkat Ali. Boosts testosterone, libido, energy, and stamina. Relieves stress. 60 veggie capsules.",
    shortDescription: "Energy & testosterone — 60 caps.",
    category: "Sports Nutrition",
    image: "/products/tongkat-ali.jpg",
    rating: 5,
    inStock: true,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Ahmed Hassan",
    role: "Fitness Enthusiast",
    content:
      "Abaal Care has been my go-to for supplements in Somalia. Genuine products, great prices, and fast delivery. The ON Gold Standard Whey is the real deal!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    id: "2",
    name: "Fatima Ali",
    role: "Health Coach",
    content:
      "I recommend Abaal Care to all my clients. Their product range is impressive and the team is incredibly knowledgeable about nutrition and supplements.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: "3",
    name: "Omar Jama",
    role: "Bodybuilder",
    content:
      "Finally, a trusted supplement store in Mogadishu! I've been ordering creatine and protein from them for months. Always authentic, always on time.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
  {
    id: "4",
    name: "Amina Mohamed",
    role: "Wellness Blogger",
    content:
      "The marine collagen from Abaal Care transformed my skin routine. Premium quality products at affordable prices. Their WhatsApp ordering is super convenient!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];

export const BRANCHES: Branch[] = [
  {
    id: "1",
    name: "Main Branch - Mogadishu",
    address: "Hodan District, Mogadishu, Somalia",
    phone: "+252 61 489 1124",
    hours: "Sat - Thu: 8:00 AM - 9:00 PM",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80",
  },
  {
    id: "2",
    name: "Hargeisa Branch",
    address: "Central Market Area, Hargeisa, Somalia",
    phone: "+252 63 123 4567",
    hours: "Sat - Thu: 9:00 AM - 8:00 PM",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
  },
  {
    id: "3",
    name: "Bosaso Branch",
    address: "Downtown Bosaso, Puntland, Somalia",
    phone: "+252 90 987 6543",
    hours: "Sat - Thu: 8:30 AM - 8:30 PM",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "10 Essential Supplements for Beginners",
    excerpt:
      "Starting your supplement journey? Here are the must-have products every beginner should consider for optimal health.",
    category: "Supplement Guides",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
    author: "Dr. Hassan Ali",
    date: "2026-03-15",
    readTime: "5 min read",
    featured: true,
  },
  {
    id: "2",
    title: "The Science Behind Creatine Monohydrate",
    excerpt:
      "Discover why creatine is one of the most researched and effective supplements for strength and performance.",
    category: "Sports Nutrition",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    author: "Abaal Care Team",
    date: "2026-03-10",
    readTime: "7 min read",
    featured: true,
  },
  {
    id: "3",
    title: "Collagen Benefits for Skin & Joints",
    excerpt:
      "Learn how marine collagen peptides can improve your skin elasticity, hair strength, and joint mobility.",
    category: "Health Tips",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80",
    author: "Fatima Nutrition",
    date: "2026-03-05",
    readTime: "4 min read",
  },
  {
    id: "4",
    title: "Pre-Workout vs Post-Workout Nutrition",
    excerpt:
      "Timing your nutrition around workouts can maximize your results. Here's what you need to know.",
    category: "Workout Articles",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
    author: "Coach Omar",
    date: "2026-02-28",
    readTime: "6 min read",
  },
  {
    id: "5",
    title: "Building a Healthy Morning Routine",
    excerpt:
      "Start your day right with these science-backed morning habits that boost energy and overall wellness.",
    category: "Healthy Lifestyle",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525cd3e?w=800&q=80",
    author: "Abaal Care Team",
    date: "2026-02-20",
    readTime: "5 min read",
  },
  {
    id: "6",
    title: "Vitamin D: The Sunshine Vitamin",
    excerpt:
      "Why Vitamin D deficiency is common and how supplementation can support your immune system and bone health.",
    category: "Nutrition Advice",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&q=80",
    author: "Dr. Hassan Ali",
    date: "2026-02-15",
    readTime: "4 min read",
  },
];

export const FAQS: FAQ[] = [
  {
    id: "1",
    question: "Are your products authentic and original?",
    answer:
      "Yes, absolutely. We are authorized distributors of all brands we carry. Every product comes directly from official brand suppliers with proper batch codes and expiry dates.",
    category: "Products",
  },
  {
    id: "2",
    question: "How can I place an order?",
    answer:
      "You can order via WhatsApp (+252 614 891 124), visit any of our branches, or call us directly. We also accept orders through our social media channels.",
    category: "Orders",
  },
  {
    id: "3",
    question: "Do you offer delivery services?",
    answer:
      "Yes, we offer fast delivery within Mogadishu and to other major cities in Somalia. Delivery times and fees depend on your location.",
    category: "Delivery",
  },
  {
    id: "4",
    question: "What payment methods do you accept?",
    answer:
      "We accept cash on delivery, mobile money (EVC Plus, Zaad, Sahal), and bank transfers. Payment details are provided when you place your order.",
    category: "Payment",
  },
  {
    id: "5",
    question: "Can I return or exchange a product?",
    answer:
      "Unopened products in original packaging can be returned within 7 days of purchase. Please contact us via WhatsApp for return authorization.",
    category: "Returns",
  },
  {
    id: "6",
    question: "How do I know which supplement is right for me?",
    answer:
      "Our trained staff can help you choose the right products based on your health goals. Contact us via WhatsApp for a free consultation.",
    category: "Products",
  },
  {
    id: "7",
    question: "Do you have a loyalty program?",
    answer:
      "Yes! Follow us on social media for exclusive deals, flash sales, and loyalty rewards for repeat customers.",
    category: "General",
  },
  {
    id: "8",
    question: "Are supplements safe to take with medications?",
    answer:
      "Always consult your healthcare provider before starting any supplement, especially if you take prescription medications or have existing health conditions.",
    category: "Health",
  },
  {
    id: "9",
    question: "What brands do you distribute?",
    answer:
      "We distribute NOW Foods, Optimum Nutrition, Applied Nutrition, Universal Nutrition, Nature Made, BioTech USA, and more premium international brands.",
    category: "Products",
  },
  {
    id: "10",
    question: "Do you offer bulk or wholesale pricing?",
    answer:
      "Yes, we offer special pricing for gyms, clinics, and bulk orders. Contact us for a custom quote.",
    category: "Orders",
  },
  {
    id: "11",
    question: "How should I store my supplements?",
    answer:
      "Store in a cool, dry place away from direct sunlight. Keep containers tightly closed. Refrigeration is recommended for some liquid supplements.",
    category: "Health",
  },
  {
    id: "12",
    question: "What are your business hours?",
    answer:
      "Our branches are open Saturday through Thursday, 8:00 AM to 9:00 PM. We are closed on Fridays.",
    category: "General",
  },
  {
    id: "13",
    question: "Can I track my order?",
    answer:
      "Yes, once your order is dispatched, we send you tracking information via WhatsApp so you can monitor delivery progress.",
    category: "Delivery",
  },
  {
    id: "14",
    question: "Do you ship internationally?",
    answer:
      "Currently, we serve customers within Somalia. International shipping may be available for bulk orders — contact us for details.",
    category: "Delivery",
  },
  {
    id: "15",
    question: "How can I become a brand ambassador?",
    answer:
      "We welcome fitness influencers and health advocates! Reach out via Instagram DM or email with your portfolio and follower stats.",
    category: "General",
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: "Award",
    title: "Premium Products",
    description: "Only authentic, internationally certified supplements from trusted brands.",
  },
  {
    icon: "Shield",
    title: "Trusted Brands",
    description: "Authorized distributor of world-renowned health and nutrition brands.",
  },
  {
    icon: "Headphones",
    title: "Professional Support",
    description: "Expert guidance from our trained nutrition and fitness specialists.",
  },
  {
    icon: "Truck",
    title: "Fast Delivery",
    description: "Quick and reliable delivery across Somalia's major cities.",
  },
  {
    icon: "Tag",
    title: "Affordable Prices",
    description: "Competitive pricing without compromising on product quality.",
  },
  {
    icon: "Heart",
    title: "Customer Satisfaction",
    description: "Thousands of happy customers trust us for their health needs.",
  },
];

export const STATS = [
  { value: 84000, suffix: "+", label: "Followers" },
  { value: 1.3, suffix: "M+", label: "Social Likes", decimals: 1 },
  { value: 3, suffix: "+", label: "Branches" },
  { value: 10000, suffix: "+", label: "Happy Customers" },
];
