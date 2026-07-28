/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { connectToDatabase } from "@/lib/mongodb";
import { UpcomingFacilitiesPageData } from "@/types/facility";

const facilitiesFilePath = path.join(process.cwd(), "src/data/upcomingFacilities.json");

function readLocalData(): UpcomingFacilitiesPageData {
  try {
    if (fs.existsSync(facilitiesFilePath)) {
      return JSON.parse(fs.readFileSync(facilitiesFilePath, "utf8"));
    }
  } catch (err) {
    console.error("Error reading local upcomingFacilities.json:", err);
  }
  return {
    headerButtonText: "🚀 Upcoming Facilities",
    headerButtonUrl: "/upcoming-facilities",
    headerButtonEnabled: true,
    pageTitle: "Upcoming Cold Chain Facilities",
    pageSubtitle: "EXPANSION & INFRASTRUCTURE PIPELINE",
    pageDescription: "Explore ThermoVault's state-of-the-art cold storage hubs under construction across major industrial belts.",
    facilities: [],
  };
}

export async function GET() {
  try {
    let data: UpcomingFacilitiesPageData | null = null;

    try {
      const { db } = await connectToDatabase();
      const doc = await db.collection("upcoming_facilities").findOne({ _id: "facilities_data" as any });
      if (doc) {
        const { _id, ...rest } = doc;
        data = rest as UpcomingFacilitiesPageData;
      }
    } catch {
      // Fallback
    }

    if (!data) {
      data = readLocalData();
    }

    // Filter only published facilities sorted by displayOrder
    const publishedFacilities = (data.facilities || [])
      .filter((f) => f.isPublished)
      .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

    return NextResponse.json(
      {
        success: true,
        data: {
          ...data,
          facilities: publishedFacilities,
        },
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
        },
      }
    );
  } catch (err: any) {
    console.error("GET /api/facilities error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
