import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";

const DB_FILE = path.join(process.cwd(), "src", "lib", "db.json");

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category: string;
  regularPrice: number;
  salePrice: number | null;
  stockQuantity: number;
  images: string[];
  description: string;
  material: string;
  color: string;
  size: string;
  occasion: string;
  tags: string[];
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isTrending: boolean;
  rating: number;
  reviewsCount: number;
  reviews: Array<{
    id: string;
    userName: string;
    rating: number;
    comment: string;
    createdAt: string;
  }>;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  passwordHash: string;
  role: "customer" | "admin";
  address?: {
    street: string;
    landmark: string;
    city: string;
    state: string;
    pinCode: string;
    country: string;
  };
  wishlist: string[];
}

export interface Order {
  id: string;
  userId: string | "guest";
  customerDetails: {
    name: string;
    phone: string;
    email: string;
  };
  shippingAddress: {
    street: string;
    landmark: string;
    city: string;
    state: string;
    pinCode: string;
    country: string;
  };
  items: Array<{
    id: string;
    name: string;
    sku: string;
    price: number;
    salePrice: number | null;
    image: string;
    quantity: number;
  }>;
  subtotal: number;
  discountCode: string | null;
  discountAmount: number;
  deliveryCharge: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: "Pending" | "Paid";
  orderStatus: "Pending" | "Paid" | "Processing" | "Packed" | "Shipped" | "Out for Delivery" | "Delivered" | "Cancelled" | "Refunded";
  trackingHistory: Array<{
    status: string;
    description: string;
    timestamp: string;
  }>;
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderValue: number;
  maxDiscountLimit?: number;
  expiryDate: string;
  isActive: boolean;
}

export interface Database {
  products: Product[];
  users: User[];
  orders: Order[];
  coupons: Coupon[];
}

const seedData = (): Database => {
  const salt = bcrypt.genSaltSync(10);
  
  return {
    users: [
      {
        id: "usr_admin",
        name: "Payel Jewel Admin",
        email: "admin@payeljewel.com",
        phone: "9876543210",
        passwordHash: bcrypt.hashSync("admin123", salt),
        role: "admin",
        wishlist: [],
      },
      {
        id: "usr_cust1",
        name: "Priya Sharma",
        email: "customer@gmail.com",
        phone: "9988776655",
        passwordHash: bcrypt.hashSync("customer123", salt),
        role: "customer",
        wishlist: ["prod_1", "prod_5"],
        address: {
          street: "Flat 402, Royal Residency, MG Road",
          landmark: "Near City Mall",
          city: "Mumbai",
          state: "Maharashtra",
          pinCode: "400001",
          country: "India",
        }
      }
    ],
    coupons: [
      {
        code: "PAYELGOLD",
        discountType: "percentage",
        discountValue: 10,
        minOrderValue: 499,
        expiryDate: "2027-12-31",
        isActive: true
      },
      {
        code: "BRIDAL20",
        discountType: "percentage",
        discountValue: 20,
        minOrderValue: 2999,
        expiryDate: "2027-12-31",
        isActive: true
      },
      {
        code: "WELCOME100",
        discountType: "fixed",
        discountValue: 100,
        minOrderValue: 999,
        expiryDate: "2027-12-31",
        isActive: true
      }
    ],
    orders: [
      {
        id: "ORD-98765",
        userId: "usr_cust1",
        customerDetails: {
          name: "Priya Sharma",
          phone: "9988776655",
          email: "customer@gmail.com"
        },
        shippingAddress: {
          street: "Flat 402, Royal Residency, MG Road",
          landmark: "Near City Mall",
          city: "Mumbai",
          state: "Maharashtra",
          pinCode: "400001",
          country: "India"
        },
        items: [
          {
            id: "prod_1",
            name: "Royal Gold Plated Jhumka",
            sku: "PJ-EAR-001",
            price: 799,
            salePrice: 599,
            image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600&auto=format&fit=crop",
            quantity: 1
          }
        ],
        subtotal: 599,
        discountCode: null,
        discountAmount: 0,
        deliveryCharge: 99,
        totalAmount: 698,
        paymentMethod: "UPI",
        paymentStatus: "Paid",
        orderStatus: "Shipped",
        trackingHistory: [
          {
            status: "Pending",
            description: "Order placed successfully.",
            timestamp: new Date(Date.now() - 48 * 3600000).toISOString()
          },
          {
            status: "Paid",
            description: "Payment confirmed via UPI.",
            timestamp: new Date(Date.now() - 48 * 3600000).toISOString()
          },
          {
            status: "Processing",
            description: "Order is being verified and prepared.",
            timestamp: new Date(Date.now() - 36 * 3600000).toISOString()
          },
          {
            status: "Packed",
            description: "Order is packed in a premium jewelry gift box.",
            timestamp: new Date(Date.now() - 24 * 3600000).toISOString()
          },
          {
            status: "Shipped",
            description: "Order shipped via Bluedart Express. AWB: 748291038",
            timestamp: new Date(Date.now() - 12 * 3600000).toISOString()
          }
        ],
        createdAt: new Date(Date.now() - 48 * 3600000).toISOString()
      }
    ],
    products: [
      {
        id: "prod_1",
        name: "Royal Gold Plated Jhumka",
        slug: "royal-gold-plated-jhumka",
        sku: "PJ-EAR-001",
        category: "earrings",
        regularPrice: 799,
        salePrice: 599,
        stockQuantity: 15,
        images: [
          "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=600&auto=format&fit=crop"
        ],
        description: "Elegant handcrafted imitation jhumkas from Payel Jewel, designed to add a premium touch to your traditional look. Crafted with intricate filigree details and premium gold plating, finished with delicate white pearls.",
        material: "Brass with Gold Plating & Pearls",
        color: "Gold / White",
        size: "Medium (3.2 inches)",
        occasion: "Festive & Bridal Wear",
        tags: ["jhumka", "earrings", "traditional", "gold", "pearls"],
        isFeatured: true,
        isNewArrival: false,
        isBestSeller: true,
        isTrending: true,
        rating: 4.8,
        reviewsCount: 3,
        reviews: [
          { id: "rev_1", userName: "Asha Sen", rating: 5, comment: "Absolutely stunning! Looks exactly like real gold and the pearl finishing is beautiful.", createdAt: "2026-05-15T10:00:00Z" },
          { id: "rev_2", userName: "Pooja Roy", rating: 4, comment: "Very elegant. A bit heavy to wear for 8+ hours, but beautiful.", createdAt: "2026-05-20T11:30:00Z" },
          { id: "rev_3", userName: "Megha Gupta", rating: 5, comment: "I wore it for my brother's wedding, got so many compliments! Highly recommend.", createdAt: "2026-06-01T14:15:00Z" }
        ]
      },
      {
        id: "prod_2",
        name: "Rose Gold Party Wear Necklace",
        slug: "rose-gold-party-wear-necklace",
        sku: "PJ-NEC-002",
        category: "necklaces",
        regularPrice: 1999,
        salePrice: 1499,
        stockQuantity: 4,
        images: [
          "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1611085583191-a3b1a1a294fc?q=80&w=600&auto=format&fit=crop"
        ],
        description: "A gorgeous rose gold necklace featuring premium American Diamond (AD) stone clusters. It sits beautifully on the neckline, making it the perfect statement accessory for parties, receptions, and cocktail nights.",
        material: "Alloy with Rose Gold Plating & American Diamonds",
        color: "Rose Gold / Clear White",
        size: "Adjustable Chain",
        occasion: "Party Wear & Receptions",
        tags: ["necklace", "rose gold", "american diamond", "party wear"],
        isFeatured: true,
        isNewArrival: true,
        isBestSeller: false,
        isTrending: true,
        rating: 4.6,
        reviewsCount: 2,
        reviews: [
          { id: "rev_4", userName: "Sneha Nair", rating: 5, comment: "Sparkles like a real diamond! Highly premium finishing.", createdAt: "2026-05-25T08:20:00Z" },
          { id: "rev_5", userName: "Ritu Verma", rating: 4, comment: "Stunning necklace. The locking clasp is secure. Good delivery speed.", createdAt: "2026-06-05T09:45:00Z" }
        ]
      },
      {
        id: "prod_3",
        name: "Traditional Bridal Jewelry Set",
        slug: "traditional-bridal-jewelry-set",
        sku: "PJ-BDL-003",
        category: "bridal-jewelry",
        regularPrice: 4999,
        salePrice: 3899,
        stockQuantity: 6,
        images: [
          "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=600&auto=format&fit=crop"
        ],
        description: "A comprehensive traditional bridal jewelry set containing a heavy Kundan necklace, matching drop earrings, a stunning maang tikka, and a pair of bridal hand harnesses (hathphool). Crafted with rich gold plating, ruby red stone drops, and fine Kundan glass settings.",
        material: "Copper-Alloy Base, Gold Plated with Kundan & Rubies",
        color: "Gold / Red / Cream",
        size: "Standard (Choker is adjustable)",
        occasion: "Bridal Wear & Weddings",
        tags: ["bridal set", "necklace", "kundan", "wedding", "combo"],
        isFeatured: true,
        isNewArrival: false,
        isBestSeller: true,
        isTrending: false,
        rating: 4.9,
        reviewsCount: 1,
        reviews: [
          { id: "rev_6", userName: "Kriti Sen", rating: 5, comment: "Extremely heavy and luxurious. Worth every single rupee. It looks absolutely royal!", createdAt: "2026-06-08T12:00:00Z" }
        ]
      },
      {
        id: "prod_4",
        name: "Elegant Stone Bracelet",
        slug: "elegant-stone-bracelet",
        sku: "PJ-BRC-004",
        category: "bracelets",
        regularPrice: 899,
        salePrice: 649,
        stockQuantity: 22,
        images: [
          "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop"
        ],
        description: "Slim and sophisticated, this crystal stone bracelet features hand-set cubic zirconia stones in an adjustable rhodium-plated chain. Ideal for stackable styling or simple solo elegance.",
        material: "Brass with Silver Plating & Cubic Zirconia",
        color: "Silver / Crystal Clear",
        size: "Adjustable (Up to 7.8 inches)",
        occasion: "Daily Wear & Western Outfits",
        tags: ["bracelet", "silver", "cz stone", "daily wear", "adjustable"],
        isFeatured: false,
        isNewArrival: false,
        isBestSeller: true,
        isTrending: false,
        rating: 4.5,
        reviewsCount: 2,
        reviews: [
          { id: "rev_7", userName: "Dipti Das", rating: 4, comment: "Very delicate. Looks great with formal shirts and casual dresses.", createdAt: "2026-05-18T15:20:00Z" },
          { id: "rev_8", userName: "Anjali M.", rating: 5, comment: "Shines beautifully. The adjustor chain is smooth and works well.", createdAt: "2026-05-22T16:40:00Z" }
        ]
      },
      {
        id: "prod_5",
        name: "Premium Pearl Earrings",
        slug: "premium-pearl-earrings",
        sku: "PJ-EAR-005",
        category: "earrings",
        regularPrice: 699,
        salePrice: 499,
        stockQuantity: 18,
        images: [
          "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop"
        ],
        description: "Timeless elegance for the modern woman. Featuring high-grade freshwater replica pearls secured inside a delicate crown casing with hypoallergenic push-back posts.",
        material: "Sterling Silver Base with Shell Pearls",
        color: "Ivory White / Silver",
        size: "0.5 inch diameter",
        occasion: "Daily Wear & Office Wear",
        tags: ["earrings", "pearls", "silver", "office wear", "studs"],
        isFeatured: false,
        isNewArrival: true,
        isBestSeller: false,
        isTrending: false,
        rating: 4.7,
        reviewsCount: 1,
        reviews: [
          { id: "rev_9", userName: "Kalyani S.", rating: 5, comment: "Classy and premium. Perfect size for daily office wear.", createdAt: "2026-06-03T10:10:00Z" }
        ]
      },
      {
        id: "prod_6",
        name: "Festive Bangle Combo Set",
        slug: "festive-bangle-combo-set",
        sku: "PJ-BAN-006",
        category: "bangles",
        regularPrice: 1299,
        salePrice: 999,
        stockQuantity: 3,
        images: [
          "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=600&auto=format&fit=crop"
        ],
        description: "A gorgeous set of 4 gold-plated stone-studded bangles, intricately decorated with ruby red and emerald green stones. These bangles add instant festive vibrance to any saree or lehenga.",
        material: "Brass with Gold Plating & Synthetic Rubies & Emeralds",
        color: "Gold / Red / Green",
        size: "2.6 (Medium-Large)",
        occasion: "Festive Wear & Diwali Special",
        tags: ["bangles", "gold", "ruby", "emerald", "festive", "combo"],
        isFeatured: false,
        isNewArrival: false,
        isBestSeller: false,
        isTrending: true,
        rating: 4.4,
        reviewsCount: 1,
        reviews: [
          { id: "rev_10", userName: "Preeti V.", rating: 4, comment: "Very good shine, fits perfectly. The packaging was lovely too.", createdAt: "2026-05-30T17:00:00Z" }
        ]
      },
      {
        id: "prod_7",
        name: "Classic Adjustable Ring",
        slug: "classic-adjustable-ring",
        sku: "PJ-RNG-007",
        category: "rings",
        regularPrice: 499,
        salePrice: 349,
        stockQuantity: 30,
        images: [
          "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop"
        ],
        description: "An adjustable luxury ring centered around a brilliant oval cut synthetic sapphire surrounded by tiny white cz stones. The band is flexible to fit any finger size.",
        material: "Alloy with Platinum Finish & Sapphire Glass",
        color: "Silver / Royal Blue",
        size: "Adjustable (One Size Fits All)",
        occasion: "Daily Wear & Party Wear",
        tags: ["ring", "sapphire", "blue", "adjustable", "silver"],
        isFeatured: false,
        isNewArrival: true,
        isBestSeller: false,
        isTrending: false,
        rating: 4.6,
        reviewsCount: 2,
        reviews: [
          { id: "rev_11", userName: "Tanu Bose", rating: 5, comment: "It looks very rich. Blue stone is beautiful and the size adjustment is very easy.", createdAt: "2026-06-02T13:40:00Z" },
          { id: "rev_12", userName: "Aditi S.", rating: 4, comment: "Good quality. Shines well in light.", createdAt: "2026-06-06T15:22:00Z" }
        ]
      },
      {
        id: "prod_8",
        name: "Designer Chandbali Earrings",
        slug: "designer-chandbali-earrings",
        sku: "PJ-EAR-008",
        category: "earrings",
        regularPrice: 1199,
        salePrice: 899,
        stockQuantity: 12,
        images: [
          "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=600&auto=format&fit=crop"
        ],
        description: "Designer gold-plated Chandbalis featuring delicate crescent moon contours, sparkling stones, and dangling tiny white pearls. A must-have accessory for weddings, Eid, and festive events.",
        material: "Brass base, Gold plated with Kundan & Pearls",
        color: "Gold / Off-white",
        size: "Large (3.8 inches)",
        occasion: "Festive Wear & Party Wear",
        tags: ["chandbali", "earrings", "traditional", "gold", "pearls"],
        isFeatured: true,
        isNewArrival: true,
        isBestSeller: false,
        isTrending: false,
        rating: 4.8,
        reviewsCount: 1,
        reviews: [
          { id: "rev_13", userName: "Lalitha Sharma", rating: 5, comment: "Incredibly pretty chandbalis. Lightweight compared to their size!", createdAt: "2026-06-09T14:55:00Z" }
        ]
      }
    ]
  };
};

export const getDb = (): Database => {
  if (!fs.existsSync(DB_FILE)) {
    const parentDir = path.dirname(DB_FILE);
    if (!fs.existsSync(parentDir)) {
      fs.mkdirSync(parentDir, { recursive: true });
    }
    const seed = seedData();
    fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), "utf8");
    return seed;
  }

  try {
    const fileContent = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(fileContent);
  } catch (error) {
    console.error("Error reading database file, returning seed:", error);
    const seed = seedData();
    fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), "utf8");
    return seed;
  }
};

export const saveDb = (data: Database): void => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Error writing to database file:", error);
  }
};

// Database queries & helpers
export const dbHelpers = {
  // Product Helpers
  getProducts: (): Product[] => getDb().products,
  getProductById: (id: string): Product | undefined => getDb().products.find((p) => p.id === id),
  getProductBySlug: (slug: string): Product | undefined => getDb().products.find((p) => p.slug === slug),
  
  createProduct: (product: Omit<Product, "id" | "reviews" | "rating" | "reviewsCount">): Product => {
    const db = getDb();
    const newProduct: Product = {
      ...product,
      id: "prod_" + Date.now(),
      rating: 5,
      reviewsCount: 0,
      reviews: []
    };
    db.products.push(newProduct);
    saveDb(db);
    return newProduct;
  },

  updateProduct: (id: string, updatedFields: Partial<Product>): Product | null => {
    const db = getDb();
    const index = db.products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    db.products[index] = { ...db.products[index], ...updatedFields };
    saveDb(db);
    return db.products[index];
  },

  deleteProduct: (id: string): boolean => {
    const db = getDb();
    const initialLen = db.products.length;
    db.products = db.products.filter((p) => p.id !== id);
    if (db.products.length === initialLen) return false;
    saveDb(db);
    return true;
  },

  // User Helpers
  getUsers: (): User[] => getDb().users,
  getUserById: (id: string): User | undefined => getDb().users.find((u) => u.id === id),
  getUserByEmail: (email: string): User | undefined => getDb().users.find((u) => u.email.toLowerCase() === email.toLowerCase()),
  
  createUser: (user: Omit<User, "id" | "role" | "wishlist"> & { role?: "customer" | "admin" }): User => {
    const db = getDb();
    const newUser: User = {
      ...user,
      id: "usr_" + Date.now(),
      role: user.role || "customer",
      wishlist: []
    };
    db.users.push(newUser);
    saveDb(db);
    return newUser;
  },

  updateUser: (id: string, updatedFields: Partial<User>): User | null => {
    const db = getDb();
    const index = db.users.findIndex((u) => u.id === id);
    if (index === -1) return null;

    db.users[index] = { ...db.users[index], ...updatedFields };
    saveDb(db);
    return db.users[index];
  },

  // Wishlist Helpers
  toggleWishlist: (userId: string, productId: string): string[] | null => {
    const db = getDb();
    const userIndex = db.users.findIndex((u) => u.id === userId);
    if (userIndex === -1) return null;

    const user = db.users[userIndex];
    if (user.wishlist.includes(productId)) {
      user.wishlist = user.wishlist.filter((id) => id !== productId);
    } else {
      user.wishlist.push(productId);
    }
    saveDb(db);
    return user.wishlist;
  },

  // Order Helpers
  getOrders: (): Order[] => getDb().orders,
  getOrderById: (id: string): Order | undefined => getDb().orders.find((o) => o.id === id),
  getOrdersByUserId: (userId: string): Order[] => getDb().orders.filter((o) => o.userId === userId),
  
  createOrder: (order: Omit<Order, "id" | "createdAt" | "orderStatus" | "trackingHistory">): Order => {
    const db = getDb();
    const orderId = "ORD-" + Math.floor(10000 + Math.random() * 90000);
    
    // Decrement stock for purchased items
    order.items.forEach((item) => {
      const pIdx = db.products.findIndex((p) => p.id === item.id);
      if (pIdx !== -1) {
        db.products[pIdx].stockQuantity = Math.max(0, db.products[pIdx].stockQuantity - item.quantity);
      }
    });

    const newOrder: Order = {
      ...order,
      id: orderId,
      orderStatus: order.paymentStatus === "Paid" ? "Paid" : "Pending",
      trackingHistory: [
        {
          status: "Pending",
          description: "Order placed successfully.",
          timestamp: new Date().toISOString()
        },
        ...(order.paymentStatus === "Paid" ? [{
          status: "Paid",
          description: `Payment of ₹${order.totalAmount} verified successfully.`,
          timestamp: new Date().toISOString()
        }] : [])
      ],
      createdAt: new Date().toISOString()
    };
    
    db.orders.push(newOrder);
    saveDb(db);
    return newOrder;
  },

  updateOrderStatus: (id: string, status: Order["orderStatus"], description?: string): Order | null => {
    const db = getDb();
    const index = db.orders.findIndex((o) => o.id === id);
    if (index === -1) return null;

    const order = db.orders[index];
    order.orderStatus = status;
    
    // Sync payment status if marked as Paid
    if (status === "Paid") {
      order.paymentStatus = "Paid";
    }

    order.trackingHistory.push({
      status,
      description: description || `Order status updated to ${status}.`,
      timestamp: new Date().toISOString()
    });

    saveDb(db);
    return order;
  },

  // Coupon Helpers
  getCoupons: (): Coupon[] => getDb().coupons,
  getCouponByCode: (code: string): Coupon | undefined => getDb().coupons.find((c) => c.code.toUpperCase() === code.toUpperCase() && c.isActive),
  
  createCoupon: (coupon: Coupon): Coupon => {
    const db = getDb();
    db.coupons = db.coupons.filter((c) => c.code.toUpperCase() !== coupon.code.toUpperCase());
    db.coupons.push(coupon);
    saveDb(db);
    return coupon;
  },

  toggleCouponActive: (code: string): boolean => {
    const db = getDb();
    const index = db.coupons.findIndex((c) => c.code.toUpperCase() === code.toUpperCase());
    if (index === -1) return false;
    db.coupons[index].isActive = !db.coupons[index].isActive;
    saveDb(db);
    return true;
  },

  // Dashboard Metrics
  getAnalytics: () => {
    const db = getDb();
    const totalOrders = db.orders.length;
    
    // Total Revenue from Paid orders
    const totalRevenue = db.orders
      .filter((o) => o.paymentStatus === "Paid")
      .reduce((sum, o) => sum + o.totalAmount, 0);

    const pendingOrdersCount = db.orders.filter((o) => o.orderStatus === "Pending" || o.orderStatus === "Paid" || o.orderStatus === "Processing").length;
    const totalProducts = db.products.length;
    const totalCustomers = db.users.filter((u) => u.role === "customer").length;

    // Sales by day of last 7 days representation
    const salesByDay: Record<string, number> = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayStr = d.toLocaleDateString("en-IN", { weekday: "short" });
      salesByDay[dayStr] = 0;
    }

    db.orders
      .filter((o) => o.paymentStatus === "Paid")
      .forEach((o) => {
        const orderDate = new Date(o.createdAt);
        const dayStr = orderDate.toLocaleDateString("en-IN", { weekday: "short" });
        if (dayStr in salesByDay) {
          salesByDay[dayStr] += o.totalAmount;
        }
      });

    const chartData = Object.keys(salesByDay).map((day) => ({
      name: day,
      revenue: salesByDay[day]
    }));

    return {
      totalOrders,
      totalRevenue,
      pendingOrdersCount,
      totalProducts,
      totalCustomers,
      chartData
    };
  }
};
