import { NextResponse } from "next/server";
import { fetchTrackersForUser, insertTracker } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import type { AddTrackerFormData } from "@/types/tracker";

async function getAuthedUserId() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;
  return user.id;
}

export async function GET() {
  const userId = await getAuthedUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const trackers = await fetchTrackersForUser(userId);
    return NextResponse.json(trackers);
  } catch (error) {
    console.error("Failed to fetch trackers:", error);
    return NextResponse.json({ error: "Failed to fetch trackers" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const userId = await getAuthedUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as AddTrackerFormData;
    if (!body.deviceSerial?.trim() || !body.childName?.trim()) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const tracker = await insertTracker(userId, {
      deviceSerial: body.deviceSerial.trim(),
      childName: body.childName.trim(),
    });
    return NextResponse.json(tracker, { status: 201 });
  } catch (error) {
    console.error("Failed to add tracker:", error);
    return NextResponse.json({ error: "Failed to add tracker" }, { status: 500 });
  }
}