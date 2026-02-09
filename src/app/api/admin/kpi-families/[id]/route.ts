import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single KPI family
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const family = await db.kPIFamily.findUnique({
      where: { id: parseInt(params.id) },
      include: {
        kpis: true,
      },
    });

    if (!family) {
      return NextResponse.json(
        { error: "KPI family not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(family);
  } catch (error) {
    console.error("Error fetching KPI family:", error);
    return NextResponse.json(
      { error: "Failed to fetch KPI family" },
      { status: 500 }
    );
  }
}

// PUT update KPI family
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const family = await db.kPIFamily.update({
      where: { id: parseInt(params.id) },
      data: body,
    });

    return NextResponse.json(family);
  } catch (error) {
    console.error("Error updating KPI family:", error);
    return NextResponse.json(
      { error: "Failed to update KPI family" },
      { status: 500 }
    );
  }
}

// DELETE KPI family
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const family = await db.kPIFamily.findUnique({
      where: { id: parseInt(params.id) },
      include: {
        kpis: true,
      },
    });

    if (!family) {
      return NextResponse.json(
        { error: "KPI family not found" },
        { status: 404 }
      );
    }

    if (family.kpis.length > 0) {
      return NextResponse.json(
        { error: "Cannot delete family with KPIs" },
        { status: 400 }
      );
    }

    await db.kPIFamily.delete({
      where: { id: parseInt(params.id) },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting KPI family:", error);
    return NextResponse.json(
      { error: "Failed to delete KPI family" },
      { status: 500 }
    );
  }
}
