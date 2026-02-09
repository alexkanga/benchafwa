import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single operator category
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const category = await db.operatorCategory.findUnique({
      where: { id: parseInt(params.id) },
      include: {
        operators: true,
      },
    });

    if (!category) {
      return NextResponse.json(
        { error: "Operator category not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(category);
  } catch (error) {
    console.error("Error fetching operator category:", error);
    return NextResponse.json(
      { error: "Failed to fetch operator category" },
      { status: 500 }
    );
  }
}

// PUT update operator category
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const category = await db.operatorCategory.update({
      where: { id: parseInt(params.id) },
      data: body,
    });

    return NextResponse.json(category);
  } catch (error) {
    console.error("Error updating operator category:", error);
    return NextResponse.json(
      { error: "Failed to update operator category" },
      { status: 500 }
    );
  }
}

// DELETE operator category
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const category = await db.operatorCategory.findUnique({
      where: { id: parseInt(params.id) },
      include: {
        operators: true,
      },
    });

    if (!category) {
      return NextResponse.json(
        { error: "Operator category not found" },
        { status: 404 }
      );
    }

    if (category.operators.length > 0) {
      return NextResponse.json(
        { error: "Cannot delete category with operators" },
        { status: 400 }
      );
    }

    await db.operatorCategory.delete({
      where: { id: parseInt(params.id) },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting operator category:", error);
    return NextResponse.json(
      { error: "Failed to delete operator category" },
      { status: 500 }
    );
  }
}
