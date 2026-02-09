import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single formula
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const formula = await db.subscriptionFormula.findUnique({
      where: { id: parseInt(params.id) },
    });

    if (!formula) {
      return NextResponse.json(
        { error: "Formula not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(formula);
  } catch (error) {
    console.error("Error fetching formula:", error);
    return NextResponse.json(
      { error: "Failed to fetch formula" },
      { status: 500 }
    );
  }
}

// PUT update formula
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const formula = await db.subscriptionFormula.update({
      where: { id: parseInt(params.id) },
      data: body,
    });

    return NextResponse.json(formula);
  } catch (error) {
    console.error("Error updating formula:", error);
    return NextResponse.json(
      { error: "Failed to update formula" },
      { status: 500 }
    );
  }
}

// DELETE formula
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.subscriptionFormula.delete({
      where: { id: parseInt(params.id) },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting formula:", error);
    return NextResponse.json(
      { error: "Failed to delete formula" },
      { status: 500 }
    );
  }
}
