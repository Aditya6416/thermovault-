import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { connectToDatabase } from "@/lib/mongodb";
import { FaqEntity, FaqSchemaLD } from "@/types/faq";

const faqsFilePath = path.join(process.cwd(), "src/data/faqs.json");

function readLocalFaqs(): FaqEntity[] {
  try {
    if (fs.existsSync(faqsFilePath)) {
      const data = fs.readFileSync(faqsFilePath, "utf8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading local faqs.json:", err);
  }
  return [];
}

function generateFaqSchema(faqs: FaqEntity[]): FaqSchemaLD {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.replace(/<[^>]*>?/gm, "").trim(), // Strip HTML for clean schema output if rich text
      },
    })),
  };
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const serviceSlug = searchParams.get("serviceSlug") || searchParams.get("slug") || "";

    let allFaqs: FaqEntity[] = [];

    // Attempt MongoDB fetch first
    try {
      const { db } = await connectToDatabase();
      const docs = await db.collection("faqs_v2").find({}).toArray();
      if (docs && docs.length > 0) {
        allFaqs = docs.map(({ _id, ...rest }) => rest as FaqEntity);
      }
    } catch {
      // Fallback to local faqs.json
    }

    if (!allFaqs || allFaqs.length === 0) {
      allFaqs = readLocalFaqs();
    }

    const now = new Date().toISOString();

    // Map service aliases
    const canonicalSlugMap: Record<string, string> = {
      "modular-cold-rooms": "cold-storage",
      "cold-room": "cold-storage",
      "fruits-vegetables": "ripening-chambers",
      "dairy-milk-products": "dairy-refrigeration",
      "refrigeration-systems": "industrial-refrigeration",
      "last-mile-dark-store": "warehouse-cooling",
      "blast-chillers": "blast-freezer",
      "meat-poultry": "blast-freezer",
      "seafood-fish": "blast-freezer",
      "clean-rooms": "clean-room",
      "pharmaceuticals": "clean-room",
      "consultation": "refrigeration-consultancy",
      "subsidy-assistant": "refrigeration-consultancy",
      amc: "amc-maintenance",
    };

    const targetSlug = canonicalSlugMap[serviceSlug.toLowerCase()] || serviceSlug.toLowerCase();

    // Filter ONLY published FAQs, not soft-deleted, and scheduledAt <= now
    let filtered = allFaqs.filter((faq) => {
      if (faq.isDeleted) return false;
      if (faq.status !== "published") return false;
      if (faq.scheduledAt && new Date(faq.scheduledAt).toISOString() > now) return false;

      if (!targetSlug) return true;

      const itemService = (faq.serviceSlug || faq.serviceId || "").toLowerCase();
      return itemService === targetSlug;
    });

    // Sort by displayOrder ascending
    filtered.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

    // Fallback if no FAQs found for specific custom slug: return published top cold-storage FAQs
    if (filtered.length === 0 && targetSlug) {
      filtered = allFaqs
        .filter((faq) => !faq.isDeleted && faq.status === "published" && (faq.serviceSlug === "cold-storage" || faq.serviceId === "cold-storage"))
        .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    }

    const schema = generateFaqSchema(filtered);

    return NextResponse.json(
      {
        success: true,
        count: filtered.length,
        serviceSlug: targetSlug,
        data: filtered,
        schema,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
        },
      }
    );
  } catch (err: any) {
    console.error("GET /api/faqs error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to fetch FAQs" },
      { status: 500 }
    );
  }
}
