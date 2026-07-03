export const WHATSAPP_NUMBER = "252614891124";

export const SITE_CONFIG = {
  name: "Abaal Care & Supplements",
  tagline: "Your Trusted Partner in Health & Wellness",
  description:
    "Premium Vitamins, Sports Nutrition & Supplements Carefully Selected to Help You Live Healthier Every Day.",
  email: "info@abaalcare.com",
  phone: "+252 61 489 1124",
  whatsapp: WHATSAPP_NUMBER,
  address: "Mogadishu, Somalia",
  social: {
    facebook: "https://facebook.com/abaalcare",
    instagram: "https://instagram.com/abaalcare",
    twitter: "https://twitter.com/abaalcare",
    tiktok: "https://tiktok.com/@abaalcare",
  },
};

export function getWhatsAppLink(productName?: string) {
  const message = productName
    ? `Hello Abaal Care,\n\nI'm interested in ordering:\n\nProduct: ${productName}\n\nPlease provide price, availability and delivery information.\n\nThank you.`
    : "Hello Abaal Care, I would like to inquire about your products and services. Thank you.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
