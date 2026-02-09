import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single operator
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const operator = await db.operator.findUnique({
      where: { id: parseInt(params.id) },
      include: {
        category: true,
        kpiValues: {
          include: {
            kpi: {
              include: {
                family: true,
              },
            },
          },
        },
      },
    });

    if (!operator) {
      return NextResponse.json(
        { error: "Operator not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(operator);
  } catch (error) {
    console.error("Error fetching operator:", error);
    return NextResponse.json(
      { error: "Failed to fetch operator" },
      { status: 500 }
    );
  }
}

// PUT update operator
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const operator = await db.operator.update({
      where: { id: parseInt(params.id) },
      data: body,
    });

    return NextResponse.json(operator);
  } catch (error) {
    console.error("Error updating operator:", error);
    return NextResponse.json(
      { error: "Failed to update operator" },
      { status: 500 }
    );
  }
}

// DELETE operator
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.operator.delete({
      where: { id: parseInt(params.id) },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting operator:", error);
    return NextResponse.json(
      { error: "Failed to delete operator" },
      { status: 500 }
    );
  }
}
