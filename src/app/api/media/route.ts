/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { MediaAsset } from "@/types/homepage";

const mediaJsonPath = path.join(process.cwd(), "src/data/media.json");

function readMedia(): MediaAsset[] {
  try {
    if (fs.existsSync(mediaJsonPath)) {
      return JSON.parse(fs.readFileSync(mediaJsonPath, "utf8"));
    }
  } catch (err) {
    console.error("Error reading media.json:", err);
  }
  // Default media assets from existing project images
  return [
    {
      id: "media-1",
      name: "hero_background.png",
      url: "/images/hero_background.png",
      fileType: "image",
      fileSize: "1.2 MB",
      altText: "ThermoVault Industrial Cold Storage Background",
      folder: "banners",
      createdAt: new Date().toISOString(),
    },
    {
      id: "media-2",
      name: "hero.png",
      url: "/images/hero.png",
      fileType: "image",
      fileSize: "850 KB",
      altText: "Modular Walk-In Cold Room Panel Erection",
      folder: "cold-rooms",
      createdAt: new Date().toISOString(),
    },
    {
      id: "media-3",
      name: "refrigeration_system.png",
      url: "/images/refrigeration_system.png",
      fileType: "image",
      fileSize: "920 KB",
      altText: "Bitzer Industrial Condensing Unit Plant",
      folder: "machinery",
      createdAt: new Date().toISOString(),
    },
    {
      id: "media-4",
      name: "mushroom_saffron_cultivation.png",
      url: "/images/mushroom_saffron_cultivation.png",
      fileType: "image",
      fileSize: "780 KB",
      altText: "Precision Indoor Saffron & Mushroom Climate Chamber",
      folder: "cultivation",
      createdAt: new Date().toISOString(),
    },
    {
      id: "media-5",
      name: "ripening_chamber.png",
      url: "/images/ripening_chamber.png",
      fileType: "image",
      fileSize: "810 KB",
      altText: "Automated Banana & Fruit Ripening Chamber",
      folder: "chambers",
      createdAt: new Date().toISOString(),
    },
    {
      id: "media-6",
      name: "blast_chiller.png",
      url: "/images/blast_chiller.png",
      fileType: "image",
      fileSize: "740 KB",
      altText: "High Capacity Rapid Blast Chiller Unit",
      folder: "machinery",
      createdAt: new Date().toISOString(),
    },
  ];
}

function saveMedia(items: MediaAsset[]): boolean {
  try {
    fs.writeFileSync(mediaJsonPath, JSON.stringify(items, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("Error writing media.json:", err);
    return false;
  }
}

// GET /api/media (Search, filter by fileType, folder)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = (searchParams.get("search") || "").trim().toLowerCase();
    const type = searchParams.get("type") || "all";

    let media = readMedia();

    if (type !== "all") {
      media = media.filter((m) => m.fileType === type);
    }

    if (search) {
      media = media.filter(
        (m) =>
          m.name.toLowerCase().includes(search) ||
          m.altText.toLowerCase().includes(search) ||
          (m.folder && m.folder.toLowerCase().includes(search))
      );
    }

    return NextResponse.json({ success: true, count: media.length, data: media });
  } catch (err: any) {
    console.error("GET /api/media error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST /api/media (Upload asset or create metadata entry)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, url, fileType = "image", fileSize = "500 KB", altText = "", folder = "general" } = body;

    if (!url) {
      return NextResponse.json({ success: false, error: "Media URL is required" }, { status: 400 });
    }

    const items = readMedia();
    const newAsset: MediaAsset = {
      id: `media-${Date.now()}`,
      name: name || url.split("/").pop() || "asset",
      url,
      fileType,
      fileSize,
      altText: altText || name || "Media asset",
      folder,
      createdAt: new Date().toISOString(),
    };

    items.unshift(newAsset);
    saveMedia(items);

    return NextResponse.json({ success: true, data: newAsset });
  } catch (err: any) {
    console.error("POST /api/media error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE /api/media?id={id}
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Media ID is required" }, { status: 400 });
    }

    let items = readMedia();
    items = items.filter((m) => m.id !== id);
    saveMedia(items);

    return NextResponse.json({ success: true, message: "Media asset deleted" });
  } catch (err: any) {
    console.error("DELETE /api/media error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
