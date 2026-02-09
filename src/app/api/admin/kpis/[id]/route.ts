import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single KPI
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const kpi = await db.kPI.findUnique({
      where: { id: parseInt(params.id) },
      include: {
        family: true,
        values: {
          include: {
            operator: true,
          },
        },
      },
    });

    if (!kpi) {
      return NextResponse.json(
        { error: "KPI not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(kpi);
  } catch (error) {
    console.error("Error fetching KPI:", error);
    return NextResponse.json(
      { error: "Failed to fetch KPI" },
      { status: 500 }
    );
  }
}

// PUT update KPI
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const kpi = await db.kPI.update({
      where: { id: parseInt(params.id) },
      data: body,
    });

    return NextResponse.json(kpi);
  } catch (error) {
    console.error("Error updating KPI:", error);
    return NextResponse.json(
      { error: "Failed to update KPI" },
      { status: 500 }
    );
  }
}

// DELETE KPI
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.kPI.delete({
      where: { id: parseInt(params.id) },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting KPI:", error);
    return NextResponse.json(
      { error: "Failed to delete KPI" },
      { status: 500 }
    );
  }
}
