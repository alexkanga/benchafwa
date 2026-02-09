import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single continent
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const continent = await db.continent.findUnique({
      where: { id: parseInt(params.id) },
      include: {
        countries: true,
      },
    });

    if (!continent) {
      return NextResponse.json(
        { error: "Continent not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(continent);
  } catch (error) {
    console.error("Error fetching continent:", error);
    return NextResponse.json(
      { error: "Failed to fetch continent" },
      { status: 500 }
    );
  }
}

// PUT update continent
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const continent = await db.continent.update({
      where: { id: parseInt(params.id) },
      data: body,
    });

    return NextResponse.json(continent);
  } catch (error) {
    console.error("Error updating continent:", error);
    return NextResponse.json(
      { error: "Failed to update continent" },
      { status: 500 }
    );
  }
}

// DELETE continent
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.continent.delete({
      where: { id: parseInt(params.id) },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting continent:", error);
    return NextResponse.json(
      { error: "Failed to delete continent" },
      { status: 500 }
    );
  }
}
