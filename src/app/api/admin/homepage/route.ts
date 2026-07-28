/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { connectToDatabase } from "@/lib/mongodb";
import { HomepageConfig, HomepageRevision } from "@/types/homepage";

const homepageFilePath = path.join(process.cwd(), "src/data/homepage.json");

function readLocalHomepage(): HomepageConfig {
  try {
    if (fs.existsSync(homepageFilePath)) {
      const data = fs.readFileSync(homepageFilePath, "utf8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading local homepage.json:", err);
  }
  return {} as HomepageConfig;
}

function saveLocalHomepage(config: HomepageConfig): boolean {
  try {
    fs.writeFileSync(homepageFilePath, JSON.stringify(config, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("Error saving local homepage.json:", err);
    return false;
  }
}

async function getAdminHomepage(): Promise<HomepageConfig> {
  try {
    const { db } = await connectToDatabase();
    const doc = await db.collection("homepage_cms").findOne({ _id: "homepage_data" as any });
    if (doc) {
      const { _id, ...rest } = doc;
      return rest as HomepageConfig;
    }
  } catch {
    // Fall back to file
  }
  return readLocalHomepage();
}

async function saveAdminHomepage(config: HomepageConfig): Promise<boolean> {
  let dbSaved = false;
  try {
    const { db } = await connectToDatabase();
    await db.collection("homepage_cms").updateOne(
      { _id: "homepage_data" as any },
      { $set: config },
      { upsert: true }
    );
    dbSaved = true;
  } catch {
    // DB write fallback
  }
  const fileSaved = saveLocalHomepage(config);
  return dbSaved || fileSaved;
}

// GET /api/admin/homepage
export async function GET() {
  try {
    const config = await getAdminHomepage();
    return NextResponse.json({ success: true, data: config });
  } catch (err: any) {
    console.error("GET /api/admin/homepage error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT /api/admin/homepage (Update & Publish)
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { userRole = "super_admin", updatedBy = "Super Admin", config } = body;

    if (userRole === "viewer") {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Viewers cannot edit homepage CMS" },
        { status: 403 }
      );
    }

    if (!config || typeof config !== "object") {
      return NextResponse.json({ success: false, error: "Invalid homepage configuration payload" }, { status: 400 });
    }

    const currentConfig = await getAdminHomepage();
    const now = new Date().toISOString();

    // Store revision snapshot
    const revisions: HomepageRevision[] = currentConfig.revisions || [];
    revisions.unshift({
      revisionId: `rev-${Date.now()}`,
      updatedAt: now,
      updatedBy,
      snapshot: { ...currentConfig, revisions: [] },
    });

    const updatedConfig: HomepageConfig = {
      ...config,
      revisions: revisions.slice(0, 10), // Keep max 10 revisions
    };

    await saveAdminHomepage(updatedConfig);

    return NextResponse.json({ success: true, data: updatedConfig });
  } catch (err: any) {
    console.error("PUT /api/admin/homepage error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST /api/admin/homepage (Actions: reorder, restore_version, export, import)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, userRole = "super_admin", updatedBy = "Super Admin" } = body;
    const currentConfig = await getAdminHomepage();
    const now = new Date().toISOString();

    if (action === "reorder") {
      const { sectionOrder } = body;
      if (userRole === "viewer") {
        return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 403 });
      }

      if (!Array.isArray(sectionOrder)) {
        return NextResponse.json({ success: false, error: "sectionOrder array required" }, { status: 400 });
      }

      currentConfig.sectionOrder = sectionOrder;
      await saveAdminHomepage(currentConfig);
      return NextResponse.json({ success: true, sectionOrder });
    }

    if (action === "restore_version") {
      const { revisionId } = body;
      if (userRole === "viewer") {
        return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 403 });
      }

      const rev = (currentConfig.revisions || []).find((r) => r.revisionId === revisionId);
      if (!rev) {
        return NextResponse.json({ success: false, error: "Revision snapshot not found" }, { status: 404 });
      }

      const restored: HomepageConfig = {
        ...rev.snapshot,
        revisions: currentConfig.revisions,
      };

      await saveAdminHomepage(restored);
      return NextResponse.json({ success: true, data: restored });
    }

    if (action === "import") {
      const { data } = body;
      if (userRole === "viewer") {
        return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 403 });
      }

      if (!data || !data.hero) {
        return NextResponse.json({ success: false, error: "Invalid CMS JSON structure" }, { status: 400 });
      }

      await saveAdminHomepage(data);
      return NextResponse.json({ success: true, data });
    }

    return NextResponse.json({ success: false, error: "Unknown action" }, { status: 400 });
  } catch (err: any) {
    console.error("POST /api/admin/homepage error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
