import company from "@/data/company.json";

export function buildWhatsAppLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${company.contact.whatsappRaw}?text=${encoded}`;
}

export function enquiryMessage(productName?: string) {
  if (productName) {
    return `Hi DHPL, I'd like a quote for "${productName}". Could you share pricing and MOQ details?`;
  }
  return "Hi DHPL, I'd like to enquire about your hologram and label products. Could you share more details?";
}
