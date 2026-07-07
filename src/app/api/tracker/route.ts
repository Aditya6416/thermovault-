import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";

export async function GET() {
  try {
    const { db } = await connectToDatabase();
    const tracker = await db.collection("tracker").find({}).toArray();
    
    // Clean _id field for JSON serialization
    const cleanedTracker = tracker.map(doc => {
      const { _id, ...rest } = doc;
      return rest;
    });

    return NextResponse.json({ success: true, tracker: cleanedTracker });
  } catch (err: any) {
    console.error("GET tracker error:", err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
