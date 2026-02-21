export interface ProductSpecifications {
  [key: string]: string | undefined;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  image: string;
  price: number | null;
  priceLabel: string;
  specifications: ProductSpecifications;
  featured: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  image: string;
  productCount: number;
  products: Product[];
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  established: number;
  headquarters: string;
  poBox: string;
  phone: string;
  email: string;
  website: string;
}

export interface ProductsData {
  company: CompanyInfo;
  categories: Category[];
}
