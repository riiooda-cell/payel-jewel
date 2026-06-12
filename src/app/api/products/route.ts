import { NextResponse } from "next/server";
import { dbHelpers } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const minPrice = searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : null;
    const maxPrice = searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : null;
    const color = searchParams.get("color");
    const material = searchParams.get("material");
    const occasion = searchParams.get("occasion");
    const sort = searchParams.get("sort"); // popularity, latest, price-low-high, price-high-low
    const search = searchParams.get("search");

    let products = dbHelpers.getProducts();

    // Filtering
    if (category) {
      products = products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    if (minPrice !== null) {
      products = products.filter((p) => {
        const price = p.salePrice !== null ? p.salePrice : p.regularPrice;
        return price >= minPrice;
      });
    }
    if (maxPrice !== null) {
      products = products.filter((p) => {
        const price = p.salePrice !== null ? p.salePrice : p.regularPrice;
        return price <= maxPrice;
      });
    }
    if (color) {
      products = products.filter((p) => p.color.toLowerCase().includes(color.toLowerCase()));
    }
    if (material) {
      products = products.filter((p) => p.material.toLowerCase().includes(material.toLowerCase()));
    }
    if (occasion) {
      products = products.filter((p) => p.occasion.toLowerCase().includes(occasion.toLowerCase()));
    }
    if (search) {
      const q = search.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sorting
    if (sort === "latest") {
      // Assuming higher ID is newer for our mock database
      products = [...products].sort((a, b) => b.id.localeCompare(a.id));
    } else if (sort === "price-low-high") {
      products = [...products].sort((a, b) => {
        const priceA = a.salePrice !== null ? a.salePrice : a.regularPrice;
        const priceB = b.salePrice !== null ? b.salePrice : b.regularPrice;
        return priceA - priceB;
      });
    } else if (sort === "price-high-low") {
      products = [...products].sort((a, b) => {
        const priceA = a.salePrice !== null ? a.salePrice : a.regularPrice;
        const priceB = b.salePrice !== null ? b.salePrice : b.regularPrice;
        return priceB - priceA;
      });
    } else {
      // Default: popularity/rating
      products = [...products].sort((a, b) => b.rating - a.rating);
    }

    return NextResponse.json({ products });
  } catch (err) {
    console.error("GET Products API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const body = await request.json();
    const {
      name,
      category,
      regularPrice,
      salePrice,
      stockQuantity,
      images,
      description,
      material,
      color,
      size,
      occasion,
      tags,
      isFeatured,
      isNewArrival,
      isBestSeller,
      isTrending,
    } = body;

    if (!name || !category || regularPrice === undefined || stockQuantity === undefined || !description) {
      return NextResponse.json(
        { error: "Name, category, regularPrice, stockQuantity, and description are required" },
        { status: 400 }
      );
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const sku = "PJ-" + category.substring(0, 3).toUpperCase() + "-" + Math.floor(100 + Math.random() * 900);

    const newProduct = dbHelpers.createProduct({
      name,
      slug,
      sku,
      category,
      regularPrice: Number(regularPrice),
      salePrice: salePrice ? Number(salePrice) : null,
      stockQuantity: Number(stockQuantity),
      images: images || ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop"],
      description,
      material: material || "Imitation Alloy",
      color: color || "Gold",
      size: size || "Standard",
      occasion: occasion || "Casual Wear",
      tags: tags || [category],
      isFeatured: !!isFeatured,
      isNewArrival: !!isNewArrival,
      isBestSeller: !!isBestSeller,
      isTrending: !!isTrending,
    });

    return NextResponse.json({
      message: "Product created successfully",
      product: newProduct,
    }, { status: 201 });
  } catch (err) {
    console.error("POST Product API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
