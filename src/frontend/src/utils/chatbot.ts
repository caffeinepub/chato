export interface ChatMessage {
  id: string;
  role: "bot" | "user";
  content: string;
  timestamp: Date;
}

export function detectIntent(message: string): string {
  const msg = message.toLowerCase().trim();

  // Greeting
  if (
    /\b(hi|hello|hey|good morning|good afternoon|good evening|konnichiwa|ohayo)\b/.test(
      msg,
    )
  ) {
    return "Thank you for reaching out. We are glad you are here. How may we assist you today? We can help with wholesale sourcing, OEM production, product development, certifications, or simply point you to our online store.";
  }

  // Wholesale inquiry
  if (
    /\b(wholesale|bulk|b2b|distributor|distribution|import|sourcing|supply|supplier)\b/.test(
      msg,
    )
  ) {
    return "We would be happy to discuss wholesale supply.\n\nChato offers stable, long-term supply of certified organic matcha and green tea to businesses worldwide. Shipments are available to North America, Central and South America, Europe, Asia, Oceania, and Africa.\n\nMinimum order quantity starts from one carton (20 kg). We provide full logistics support and supply all necessary analysis and import documentation.\n\nTo proceed, we kindly ask you to share a brief overview of your business requirements. You may also contact us directly at chato.co.jp/contact and we will respond promptly.";
  }

  // OEM inquiry
  if (
    /\b(oem|private label|original brand|custom packaging|own brand|contract manufacture|blending)\b/.test(
      msg,
    )
  ) {
    return "Our OEM service covers the full process — from raw material sourcing and quality verification through blending, manufacture, and delivery.\n\nWe support custom packaging in formats including 50g to 1 kg pouches and 30g to 80g tins. We are experienced in creating original brands from the ground up, and our team can guide you through each stage.\n\nMinimum order quantities vary depending on specification. We would be glad to discuss your project in more detail. Please reach out to us at chato.co.jp/contact.";
  }

  // R&D / product development
  if (
    /\b(r&d|research|development|new product|product design|innovation|custom product|formulation)\b/.test(
      msg,
    )
  ) {
    return "Chato offers research and development support for clients who wish to create new matcha-based products for global markets.\n\nWhat makes our approach distinctive is that product design begins at the farm itself. We work with cultivation, processing, and flavour parameters together — rather than simply blending finished powders.\n\nIf you have a specific market, quality target, or product concept in mind, we are happy to begin a conversation. Please contact us at chato.co.jp/contact with your brief.";
  }

  // Catalog / price list
  if (
    /\b(catalog|catalogue|price list|pricelist|pricing|price sheet|rate card|product list)\b/.test(
      msg,
    )
  ) {
    return "Thank you for your interest.\n\nWe do not publish a fixed price list, as specifications vary considerably by grade, volume, packaging, and destination. We would first like to understand your business context so we can share information that is genuinely useful to you.\n\nIf you could share a brief overview of your project or business plan, we will respond with relevant details as quickly as possible. You may reach us through chato.co.jp/contact.";
  }

  // Sample request
  if (/\b(sample|trial|taste|tasting|try|test)\b/.test(msg)) {
    return "We would be glad to arrange a sample for you.\n\nPlease visit chato.co.jp/contact and submit your request including your name, company, and intended use. Our team will review your enquiry and follow up with you directly.";
  }

  // Shipping / countries
  if (
    /\b(ship|shipping|delivery|freight|logistics|country|countries|where|region|destination|export|import)\b/.test(
      msg,
    )
  ) {
    return "Chato currently ships to customers in North America, Central and South America, Europe, Asia, Oceania, and Africa.\n\nWe support multiple shipping arrangements including courier, airfreight, LCL (less than container load), and FCL (full container load) depending on order volume.\n\nWe also prepare all necessary documentation to support customs clearance and import compliance in your country. If you have a specific destination in mind, we are happy to discuss the arrangements in more detail.";
  }

  // Quality / certifications
  if (
    /\b(quality|certif|organic|jas|usda|fssc|standard|safe|safety|trace|traceab|testing|analysis|residue|pesticide)\b/.test(
      msg,
    )
  ) {
    return "Quality and traceability are central to how we operate.\n\nChato holds the following certifications:\n- FSSC22000 (international food safety management)\n- USDA/NOP Organic (United States)\n- Organic JAS (Japan)\n\nEvery lot is traceable from soil management and cultivation through to harvest, processing, and export. We provide full analysis documentation with each shipment to support import compliance in major markets.\n\nIf you require specific documentation for your country's regulations, please let us know and we will advise accordingly.";
  }

  // Consumer / individual purchase
  if (
    /\b(personal|individual|home|myself|consumer|retail|online store|buy|purchase|order|shop|small|gift)\b/.test(
      msg,
    )
  ) {
    return "We are pleased to offer our matcha for personal enjoyment as well.\n\nChato's online store carries ceremonial-grade matcha grown and stone-ground in Japan — the same quality we supply to our business partners worldwide. It is available for individual purchase at chato.co.jp.\n\nIf you have any questions about preparing matcha at home or choosing the right product, we are happy to assist.";
  }

  // Grievance / complaint
  if (
    /\b(complaint|problem|issue|wrong|disappointed|defective|broken|damaged|refund|return|unhappy|not satisfied|poor|error|mistake)\b/.test(
      msg,
    )
  ) {
    return "We sincerely apologise for the experience you have had. This is not the standard we hold ourselves to, and we take your concern seriously.\n\nWe would appreciate the opportunity to understand what happened and to make it right. Please contact our team directly at chato.co.jp/contact with the details of your situation, and we will respond as promptly as possible.\n\nThank you for letting us know.";
  }

  // About Chato
  if (
    /\b(about|who are|what is chato|company|background|history|founded|who you are|tell me more)\b/.test(
      msg,
    )
  ) {
    return "Chato Co., Ltd. is a vertically integrated Japanese tea company based in Japan.\n\nWe are a grower, manufacturer, and creator — managing the full supply chain from soil preparation and cultivation to processing, quality analysis, and export. There are no intermediaries between our farms and our clients.\n\nOur mission is to create a new business model for Japanese tea: one that returns fair value to the farmers who grow it, while making genuine Japanese quality available to businesses and individuals around the world.\n\nToday, we work with more than 500 customers across 15 countries.";
  }

  // Default fallback
  return "Thank you for your message. We want to make sure we give you the most helpful response possible, but we are not quite certain how to interpret your question.\n\nHere is what we can assist with:\n- Wholesale sourcing and supply\n- OEM and private label production\n- Research and product development\n- Certifications and quality documentation\n- Shipping and export logistics\n- Individual purchase and our online store\n- Sample requests\n\nIf none of these match what you are looking for, please visit chato.co.jp/contact and our team will be happy to assist you directly.";
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
