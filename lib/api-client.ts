// Client-side API wrapper for Smart Watch Store

interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  discount: number;
  stock: number;
  brand: string;
  category: string;
  specs?: Record<string, unknown>;
  image?: string;
  images?: string[];
  colors?: string[];
  in_stock: boolean;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string[];
  og_title?: string;
  og_description?: string;
  created_at?: string;
}

interface CreateProductData {
  name: string;
  slug: string;
  description?: string;
  price: number;
  discount?: number;
  stock?: number;
  brand?: string;
  category?: string;
  specs?: Record<string, unknown>;
  image?: string;
  images?: string[];
  colors?: string[];
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string[];
  og_title?: string;
  og_description?: string;
}

interface Order {
  id: string;
  customer_name: string;
  email: string;
  phone: string;
  address: string;
  city?: string;
  status: string;
  total_price: number;
  items: Array<{
    product_id: string;
    name: string;
    quantity: number;
    price: number;
  }>;
  created_at: string;
}

// Products API
export async function getProducts(options?: { category?: string; brand?: string; limit?: number }): Promise<Product[]> {
  const params = new URLSearchParams();
  if (options?.category) params.set("category", options.category);
  if (options?.brand) params.set("brand", options.brand);
  if (options?.limit) params.set("limit", options.limit.toString());

  const response = await fetch(`/api/products?${params.toString()}`);
  if (!response.ok) throw new Error("Failed to fetch products");
  return response.json();
}

export async function getProductBySlug(slug: string): Promise<Product> {
  const response = await fetch(`/api/products?slug=${slug}`);
  if (!response.ok) throw new Error("Failed to fetch product");
  return response.json();
}

export async function createProduct(data: CreateProductData): Promise<Product> {
  const response = await fetch("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to create product");
  return response.json();
}

export async function updateProduct(id: string, data: Partial<CreateProductData>): Promise<Product> {
  const response = await fetch("/api/products", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...data }),
  });
  if (!response.ok) throw new Error("Failed to update product");
  return response.json();
}

export async function deleteProduct(id: string): Promise<void> {
  const response = await fetch(`/api/products?id=${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete product");
}

// Orders API
export async function createOrder(data: {
  customer_name: string;
  email: string;
  phone: string;
  address: string;
  city?: string;
  total_price: number;
  items: Array<{
    product_id: string;
    name: string;
    quantity: number;
    price: number;
  }>;
}): Promise<Order> {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to create order");
  return response.json();
}

export async function getOrders(): Promise<Order[]> {
  const response = await fetch("/api/orders");
  if (!response.ok) throw new Error("Failed to fetch orders");
  return response.json();
}

export async function getOrderById(id: string): Promise<Order> {
  const response = await fetch(`/api/orders?id=${id}`);
  if (!response.ok) throw new Error("Failed to fetch order");
  return response.json();
}

export async function updateOrderStatus(id: string, status: string): Promise<Order> {
  const response = await fetch("/api/orders", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, status }),
  });
  if (!response.ok) throw new Error("Failed to update order");
  return response.json();
}

// Categories API
export async function getCategories(): Promise<Array<{ id: string; name: string; slug: string }>> {
  const response = await fetch("/api/categories");
  if (!response.ok) throw new Error("Failed to fetch categories");
  return response.json();
}

// AI Generation API
export async function generateSEO(productInfo: {
  name: string;
  description?: string;
  price: number;
  brand?: string;
  category?: string;
  specs?: Record<string, unknown>;
}): Promise<{
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  ogTitle: string;
  ogDescription: string;
}> {
  const response = await fetch("/api/ai/generate-seo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(productInfo),
  });
  if (!response.ok) throw new Error("Failed to generate SEO");
  return response.json();
}

export async function generateDescription(productInfo: {
  name: string;
  price?: number;
  brand?: string;
  category?: string;
  specs?: Record<string, unknown>;
}): Promise<{ description: string }> {
  const response = await fetch("/api/ai/generate-description", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(productInfo),
  });
  if (!response.ok) throw new Error("Failed to generate description");
  return response.json();
}

// Contact API
export async function submitContact(data: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}): Promise<{ success: boolean }> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to submit contact");
  return response.json();
}

// Auth helpers
export async function checkAdminAuth(): Promise<boolean> {
  try {
    const token = localStorage.getItem("admin_token");
    if (!token) return false;
    
    const response = await fetch("/api/admin/verify", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function adminLogin(email: string, password: string): Promise<{ token: string }> {
  const response = await fetch("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) throw new Error("Invalid credentials");
  return response.json();
}

// API Client object for hooks compatibility
export const apiClient = {
  getProducts: async (filters?: { type?: string; category?: string; brand?: string; featured?: boolean; minPrice?: number; maxPrice?: number }) => {
    try {
      const params = new URLSearchParams();
      if (filters?.category) params.set("category", filters.category);
      if (filters?.brand) params.set("brand", filters.brand);
      if (filters?.type) params.set("type", filters.type);
      
      const response = await fetch(`/api/products?${params.toString()}`);
      if (!response.ok) throw new Error("Failed to fetch products");
      const data = await response.json();
      return { success: true, data: data.data || data };
    } catch (error) {
      return { success: false, error: (error as Error).message };
    }
  },

  getProduct: async (id: string) => {
    try {
      const response = await fetch(`/api/products?id=${id}`);
      if (!response.ok) throw new Error("Failed to fetch product");
      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      return { success: false, error: (error as Error).message };
    }
  },

  createProduct: async (productData: CreateProductData) => {
    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });
      if (!response.ok) throw new Error("Failed to create product");
      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      return { success: false, error: (error as Error).message };
    }
  },

  updateProduct: async (id: string, productData: Partial<CreateProductData>) => {
    try {
      const response = await fetch("/api/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...productData }),
      });
      if (!response.ok) throw new Error("Failed to update product");
      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      return { success: false, error: (error as Error).message };
    }
  },

  deleteProduct: async (id: string) => {
    try {
      const response = await fetch(`/api/products?id=${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete product");
      return { success: true };
    } catch (error) {
      return { success: false, error: (error as Error).message };
    }
  },
};
