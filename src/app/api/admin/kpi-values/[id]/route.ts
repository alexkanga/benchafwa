import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single KPI value
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const kpiValue = await db.kPIValue.findUnique({
      where: { id: parseInt(params.id) },
      include: {
        operator: true,
        kpi: {
          include: {
            family: true,
          },
        },
      },
    });

    if (!kpiValue) {
      return NextResponse.json(
        { error: "KPI value not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(kpiValue);
  } catch (error) {
    console.error("Error fetching KPI value:", error);
    return NextResponse.json(
      { error: "Failed to fetch KPI value" },
      { status: 500 }
    );
  }
}

// PUT update KPI value
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const kpiValue = await db.kPIValue.update({
      where: { id: parseInt(params.id) },
      data: body,
    });

    return NextResponse.json(kpiValue);
  } catch (error) {
    console.error("Error updating KPI value:", error);
    return NextResponse.json(
      { error: "Failed to update KPI value" },
      { status: 500 }
    );
  }
}

// PATCH validate/reject KPI value
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { action, comment, adminId } = body; // 'validate' or 'reject'

    const updateData: any = {};

    if (action === "validate") {
      updateData.status = "VALIDATED";
      updateData.validatedAt = new Date();
      updateData.validatedBy = adminId;
    } else if (action === "reject") {
      updateData.status = "REJECTED";
      updateData.rejectedAt = new Date();
      updateData.rejectedBy = adminId;
      updateData.comment = comment;
    } else if (action === "pending") {
      updateData.status = "PENDING";
    }

    const kpiValue = await db.kPIValue.update({
      where: { id: parseInt(params.id) },
      data: updateData,
    });

    return NextResponse.json(kpiValue);
  } catch (error) {
    console.error("Error updating KPI value status:", error);
    return NextResponse.json(
      { error: "Failed to update KPI value status" },
      { status: 500 }
    );
  }
}

// DELETE KPI value
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.kPIValue.delete({
      where: { id: parseInt(params.id) },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting KPI value:", error);
    return NextResponse.json(
      { error: "Failed to delete KPI value" },
      { status: 500 }
    );
  }
}
