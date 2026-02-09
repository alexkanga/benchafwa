import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single home section item
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const item = await db.homeSectionItem.findUnique({
      where: { id: parseInt(params.id) },
    });

    if (!item) {
      return NextResponse.json(
        { error: "Home section item not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error("Error fetching home section item:", error);
    return NextResponse.json(
      { error: "Failed to fetch home section item" },
      { status: 500 }
    );
  }
}

// PUT update home section item
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const item = await db.homeSectionItem.update({
      where: { id: parseInt(params.id) },
      data: body,
    });

    return NextResponse.json(item);
  } catch (error) {
    console.error("Error updating home section item:", error);
    return NextResponse.json(
      { error: "Failed to update home section item" },
      { status: 500 }
    );
  }
}

// DELETE home section item
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.homeSectionItem.delete({
      where: { id: parseInt(params.id) },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting home section item:", error);
    return NextResponse.json(
      { error: "Failed to delete home section item" },
      { status: 500 }
    );
  }
}
