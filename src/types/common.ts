export interface NavLink {
  label: string;
  href: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface Stat {
  icon: string;
  value: string;
  label: string;
}

export interface TeamMember {
  name: string;
  title: string;
  image: string;
}

export interface Partner {
  name: string;
  country: string;
  logo: string;
  description: string;
  certifications: string[];
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  organization: string;
  inquiryType: string;
  message: string;
}
