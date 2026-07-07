// Central place for business details. Swap the placeholders below with real values.
export const siteConfig = {
  name: "Dhakad Solar",
  city: "Indore",
  tagline: "Bold Power. Brighter Indore.",
  quote:
    "Dhakad energy for a brighter tomorrow — powering Indore, one rooftop at a time.",
  description:
    "Dhakad Solar designs and installs rooftop and commercial solar power systems across Indore and India — from site survey to subsidy paperwork to lifetime monitoring.",
  url: "https://www.dhakadsolar.in",

  // TODO: replace with the real business WhatsApp number (with country code, no + or spaces)
  whatsappNumber: "919876543210",

  // TODO: replace with the real business contact details
  phone: "+91 98765 43210",
  email: "info@dhakadsolar.in",
  address: "204, Sunrise Business Park, AB Road, Indore, Madhya Pradesh 452001",

  // TODO: sign up free at https://web3forms.com with the business email and paste the access key here.
  // Until then, enquiry form submissions will fail with a clear on-screen message.
  web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",

  social: {
    instagram: "https://instagram.com/dhakadsolar",
    facebook: "https://facebook.com/dhakadsolar",
    linkedin: "https://linkedin.com/company/dhakadsolar",
  },

  businessHours: "Mon–Sat, 9:30 AM – 7:00 PM IST",
};

export function whatsappLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}

export const defaultWhatsappMessage =
  "Hi Dhakad Solar, I'd like to know more about installing solar for my property.";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Enquiry", href: "/enquiry" },
];
