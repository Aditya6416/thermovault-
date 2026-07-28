/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { connectToDatabase } from "@/lib/mongodb";
import { HomepageConfig } from "@/types/homepage";

const homepageFilePath = path.join(process.cwd(), "src/data/homepage.json");

function readLocalHomepage(): HomepageConfig | null {
  try {
    if (fs.existsSync(homepageFilePath)) {
      const data = fs.readFileSync(homepageFilePath, "utf8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading local homepage.json:", err);
  }
  return null;
}

export async function GET() {
  try {
    let config: HomepageConfig | null = null;

    // Try fetching from MongoDB first
    try {
      const { db } = await connectToDatabase();
      const doc = await db.collection("homepage_cms").findOne({ _id: "homepage_data" as any });
      if (doc) {
        const { _id, ...rest } = doc;
        config = rest as HomepageConfig;
      }
    } catch {
      // Fallback to local JSON file
    }

    if (!config) {
      config = readLocalHomepage();
    }

    if (!config) {
      return NextResponse.json({ success: false, error: "Homepage configuration not found" }, { status: 444 });
    }

    // Filter only enabled sections according to sectionOrder
    const activeSectionOrder = config.sectionOrder || [];

    return NextResponse.json(
      {
        success: true,
        data: config,
        activeSectionOrder,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
        },
      }
    );
  } catch (err: any) {
    console.error("GET /api/homepage error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to fetch homepage data" },
      { status: 500 }
    );
  }
}
