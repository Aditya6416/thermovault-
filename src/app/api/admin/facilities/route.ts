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
    console.error("Error reading upcomingFacilities.json:", err);
  }
  return {
    headerButtonText: "🚀 Upcoming Facilities",
    headerButtonUrl: "/upcoming-facilities",
    headerButtonEnabled: true,
    pageTitle: "Upcoming Cold Chain Facilities",
    pageSubtitle: "EXPANSION & INFRASTRUCTURE PIPELINE",
    pageDescription: "Explore ThermoVault's state-of-the-art cold storage hubs under construction.",
    facilities: [],
  };
}

function saveLocalData(data: UpcomingFacilitiesPageData): boolean {
  try {
    fs.writeFileSync(facilitiesFilePath, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("Error writing upcomingFacilities.json:", err);
    return false;
  }
}

async function getAdminData(): Promise<UpcomingFacilitiesPageData> {
  try {
    const { db } = await connectToDatabase();
    const doc = await db.collection("upcoming_facilities").findOne({ _id: "facilities_data" as any });
    if (doc) {
      const { _id, ...rest } = doc;
      return rest as UpcomingFacilitiesPageData;
    }
  } catch {
    // Fall back to file
  }
  return readLocalData();
}

async function saveAdminData(data: UpcomingFacilitiesPageData): Promise<boolean> {
  let dbSaved = false;
  try {
    const { db } = await connectToDatabase();
    await db.collection("upcoming_facilities").updateOne(
      { _id: "facilities_data" as any },
      { $set: data },
      { upsert: true }
    );
    dbSaved = true;
  } catch {
    // Fallback write
  }
  const fileSaved = saveLocalData(data);
  return dbSaved || fileSaved;
}

// GET /api/admin/facilities
export async function GET() {
  try {
    const data = await getAdminData();
    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    console.error("GET /api/admin/facilities error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT /api/admin/facilities (Update full data object)
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { data, userRole = "super_admin" } = body;

    if (userRole === "viewer") {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Viewers cannot edit facilities" },
        { status: 403 }
      );
    }

    if (!data || typeof data !== "object") {
      return NextResponse.json({ success: false, error: "Invalid data payload" }, { status: 400 });
    }

    await saveAdminData(data);
    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    console.error("PUT /api/admin/facilities error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
