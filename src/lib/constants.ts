import type { NavLink, Partner, Milestone, Stat, FaqItem } from "@/types/common";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export const COMPANY = {
  name: "Saltom Medical Equipment Trading LLC",
  shortName: "Saltom Medical",
  tagline: "Quality Medical Products at Economic Prices",
  established: 1998,
  phone: "+971-6-7431551",
  email: "info@saltommedical.com",
  address: "Al Jurf 1 Industrial Area, Ajman, UAE",
  poBox: "P.O. Box: 5998, U.A.E.",
  website: "www.saltommedical.com",
  catalogueUrl: "/catalogues/SALTOM_MEDICAL_LLC-CATALOG_2021-S.pdf",
};

export const TRUST_STATS: Stat[] = [
  { icon: "Calendar", value: "25+", label: "Years of Excellence" },
  { icon: "Package", value: "2,500+", label: "Medical Products" },
  { icon: "Globe", value: "70+", label: "Countries Served" },
  { icon: "Building2", value: "500+", label: "Healthcare Partners" },
];

export const PARTNERS: Partner[] = [
  {
    name: "Brosco International Inc.",
    country: "USA",
    logo: "/images/partners/brosco.png",
    description: "FDA Registered manufacturer with 2,500+ medical products under BROMED/MEDISOFT brands.",
    certifications: ["FDA", "ISO 9001", "CE"],
  },
  {
    name: "HMD Healthcare",
    country: "UK / India",
    logo: "/images/partners/hmd.png",
    description: "Leading manufacturer of syringes, needles, and IV products.",
    certifications: ["ISO 13485", "CE"],
  },
  {
    name: "SMI Sutures",
    country: "Belgium",
    logo: "/images/partners/smi.svg",
    description: "Premium surgical sutures manufacturer trusted by surgeons worldwide.",
    certifications: ["ISO 13485", "CE"],
  },
  {
    name: "Dynamic Techno Medicals",
    country: "India",
    logo: "/images/partners/dynamic.png",
    description: "Innovative medical devices and orthopaedic support products.",
    certifications: ["ISO 13485", "CE"],
  },
  {
    name: "Aspel",
    country: "Poland",
    logo: "/images/partners/aspel.jpg",
    description: "Advanced diagnostic equipment including ECG machines and monitors.",
    certifications: ["ISO 13485", "CE"],
  },
  {
    name: "Sturdy Industrial",
    country: "Taiwan",
    logo: "/images/partners/sturdy.svg",
    description: "Professional autoclaves and sterilization equipment manufacturer.",
    certifications: ["CE", "EN 13060"],
  },
  {
    name: "IcanClave",
    country: "China",
    logo: "/images/partners/icanclave.svg",
    description: "Sterilization solutions and vertical autoclaves for clinical use.",
    certifications: ["CE"],
  },
  {
    name: "Nanoomtech Co. Ltd",
    country: "Korea",
    logo: "/images/partners/nanoom.jpg",
    description: "Patient monitoring systems including the Heartplus series.",
    certifications: ["CE", "KFDA"],
  },
];

export const MILESTONES: Milestone[] = [
  { year: "1998", title: "Company Founded", description: "Saltom Medical Equipment Trading LLC established in UAE with a vision to serve healthcare." },
  { year: "2005", title: "Regional Expansion", description: "Extended distribution network across the GCC region, serving major hospitals." },
  { year: "2010", title: "2,500+ Products", description: "Product catalogue expanded to over 2,500 items across all medical categories." },
  { year: "2015", title: "Government Partnerships", description: "Secured major government sector contracts across the UAE and Middle East." },
  { year: "2018", title: "New Corporate HQ", description: "Inaugurated state-of-the-art office and MOH-registered warehouse in Al Jurf 1, Ajman." },
  { year: "2024", title: "Digital Transformation", description: "Launched digital catalogue and modern online presence for global reach." },
];

export const FAQ_ITEMS: FaqItem[] = [
  { question: "What is the minimum order quantity?", answer: "We accommodate orders of all sizes. Contact us for specific product MOQ details and bulk pricing." },
  { question: "Do you deliver across the UAE?", answer: "Yes, we deliver across all Emirates with our fleet and logistics partners. Standard delivery within 24 hours." },
  { question: "Can I request product samples?", answer: "Yes, we offer samples for evaluation. Please submit an inquiry through our contact form or call us directly." },
  { question: "Do you offer after-sales support?", answer: "Our dedicated biomedical engineering team provides comprehensive after-sales service and equipment maintenance." },
];

export const HOME_FAQ: FaqItem[] = [
  { question: "What types of medical equipment does Saltom Medical supply?", answer: "We supply over 2,500 medical products including surgical disposables, hospital furniture, diagnostic equipment, sutures, syringes, IV infusion sets, sterilization equipment, wound care products, and more — all sourced from FDA-registered manufacturers." },
  { question: "Where is Saltom Medical Equipment Trading LLC located?", answer: "Our headquarters and MOH-registered warehouse are located in Al Jurf 1 Industrial Area, Ajman, UAE. We serve customers across all Emirates and the broader Middle East region, covering 70+ countries." },
  { question: "What brands does Saltom Medical distribute in the UAE?", answer: "We are the sole agent for leading international brands including BROMED and MEDISOFT (Brosco International, USA), HMD Healthcare (UK/India), SMI Sutures (Belgium), Aspel (Poland), Sturdy Apex Group (Taiwan), and Nanoomtech (Korea)." },
  { question: "Does Saltom Medical deliver medical supplies across the UAE?", answer: "Yes, we provide delivery across all Emirates with our dedicated fleet and logistics partners. Standard delivery for in-stock items is within 24 hours. We also handle international shipments to over 70 countries." },
  { question: "What quality certifications do Saltom Medical products hold?", answer: "Our products meet rigorous international standards including FDA registration, ISO 9001:2008, ISO 13485:2003, EU/CE marking compliance, and UAE Ministry of Health approval. Every product undergoes quality verification before distribution." },
];

export const ABOUT_FAQ: FaqItem[] = [
  { question: "When was Saltom Medical Equipment Trading LLC established?", answer: "Saltom Medical was founded in 1998 in the United Arab Emirates. With over 25 years of continuous operation, we have built a reputation as one of the most trusted medical equipment distributors in the Middle East region." },
  { question: "Who are Saltom Medical's principal manufacturing partners?", answer: "We maintain exclusive sole agency partnerships with 8 international manufacturers: Brosco International (USA), HMD Healthcare (UK/India), SMI Sutures (Belgium), Dynamic Technomedical (India), Aspel (Poland), Sturdy Apex Group (Taiwan), Ican CLAVE (China), and Nanoomtech Co. Ltd (Korea)." },
  { question: "What is the capacity of Saltom Medical's warehouse facility?", answer: "Our MOH-registered warehouse in Al Jurf 1, Ajman spans over 15,000 square feet with climate-controlled storage, ensuring consistent stock availability and proper storage conditions for all medical products. The facility operates 24 hours for urgent requirements." },
  { question: "What quality management standards does Saltom Medical follow?", answer: "We adhere to multiple international quality standards: ISO 9001:2008 for Quality Management Systems, ISO 13485:2003 for Medical Device Quality Management, FDA registration compliance, EU Medical Device Directive requirements, and UAE Ministry of Health regulations." },
  { question: "Which countries and regions does Saltom Medical serve?", answer: "We serve healthcare institutions across 70+ countries, with a primary focus on the UAE, GCC region (Saudi Arabia, Kuwait, Oman, Bahrain, Qatar), and the broader Middle East and Africa markets. Our distribution network reaches hospitals, clinics, pharmacies, and government institutions." },
];

export const PRODUCTS_FAQ: FaqItem[] = [
  { question: "How many medical products does Saltom Medical offer?", answer: "We offer over 2,500 medical products across 25+ categories, ranging from basic surgical disposables and syringes to specialized hospital furniture, diagnostic equipment, and sterilization systems. Our product range covers virtually every medical supply need." },
  { question: "What categories of medical supplies are available at Saltom Medical?", answer: "Our product range spans syringes and needles, IV infusion sets, dental items, respiratory and airway management, anesthesia equipment, stainless steel surgical instruments, wound care and dressing, sterilization/CSSD, sutures, orthopedic supplies, diagnostics, laboratory equipment, first aid, medical furniture, PPE, gastroenterology, and urology products." },
  { question: "Are Saltom Medical products FDA approved and internationally certified?", answer: "Yes, our products are sourced exclusively from FDA-registered manufacturers and comply with international standards including ISO 13485 for medical device quality management, CE marking for European compliance, and UAE Ministry of Health requirements." },
  { question: "Can I request medical product samples from Saltom Medical?", answer: "Yes, we provide product samples for evaluation purposes. Healthcare professionals and institutions can contact our sales team at +971-6-7431551 or email info@saltommedical.com to request samples for any product in our catalogue." },
  { question: "What are the minimum order quantities for medical supplies?", answer: "We accommodate orders of all sizes — from individual clinic requirements to large-scale hospital procurement orders. Contact our team for specific product MOQ details, volume pricing, and customized supply agreements tailored to your institution's needs." },
];

export const CONTACT_FAQ: FaqItem[] = [
  { question: "How can I contact Saltom Medical for a product inquiry?", answer: "You can reach us by phone at +971-6-7431551, email at info@saltommedical.com, or visit our office at Al Jurf 1 Industrial Area, Ajman, UAE. You can also use the contact form on this page and our team will respond within one business day." },
  { question: "What are Saltom Medical's business hours?", answer: "Our office is open Saturday through Thursday from 8:00 AM to 6:00 PM (Gulf Standard Time). We are closed on Fridays. For urgent requirements, our warehouse operates 24 hours to ensure critical medical supplies are available when needed." },
  { question: "Does Saltom Medical provide product demonstrations?", answer: "Yes, we offer on-site product demonstrations for medical equipment and devices. Our biomedical engineering team can visit your facility to showcase products, provide training, and assist with equipment setup and calibration." },
  { question: "How quickly can Saltom Medical fulfill orders?", answer: "For in-stock items, we offer same-day dispatch with delivery within 24 hours across the UAE. For specialized or bulk orders, typical lead times range from 3–7 business days. International orders are handled on a case-by-case basis with dedicated logistics coordination." },
  { question: "Does Saltom Medical offer equipment maintenance and after-sales service?", answer: "Yes, our dedicated biomedical engineering team provides comprehensive after-sales support including equipment installation, preventive maintenance, calibration services, and repair. We also offer extended warranty programs and annual maintenance contracts." },
];

export const CLIENTELE = [
  { icon: "Building2", label: "Hospitals" },
  { icon: "Stethoscope", label: "Clinics" },
  { icon: "FlaskConical", label: "Laboratories" },
  { icon: "PawPrint", label: "Veterinary" },
  { icon: "GraduationCap", label: "Educational Institutions" },
  { icon: "Pill", label: "Pharmacies" },
  { icon: "Home", label: "Home Care" },
  { icon: "Heart", label: "Old Age Homes" },
  { icon: "Truck", label: "Traders" },
  { icon: "Globe", label: "International Agents" },
  { icon: "Landmark", label: "Government Institutions" },
];
