import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single subscriber
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const subscriber = await db.subscriber.findUnique({
      where: { id: params.id },
      include: {
        subscription: true,
      },
    });

    if (!subscriber) {
      return NextResponse.json(
        { error: "Subscriber not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(subscriber);
  } catch (error) {
    console.error("Error fetching subscriber:", error);
    return NextResponse.json(
      { error: "Failed to fetch subscriber" },
      { status: 500 }
    );
  }
}

// PUT update subscriber
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const subscriber = await db.subscriber.update({
      where: { id: params.id },
      data: body,
    });

    return NextResponse.json(subscriber);
  } catch (error) {
    console.error("Error updating subscriber:", error);
    return NextResponse.json(
      { error: "Failed to update subscriber" },
      { status: 500 }
    );
  }
}

// DELETE subscriber
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await db.subscriber.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting subscriber:", error);
    return NextResponse.json(
      { error: "Failed to delete subscriber" },
      { status: 500 }
    );
  }
}

// PATCH approve/reject subscriber
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { action } = body; // 'approve' or 'reject'

    const updateData: any = {};
    if (action === "approve") {
      updateData.status = "ACTIVE";
    } else if (action === "reject") {
      updateData.status = "REJECTED";
    } else if (action === "suspend") {
      updateData.status = "SUSPENDED";
    } else if (action === "activate") {
      updateData.status = "ACTIVE";
    }

    const subscriber = await db.subscriber.update({
      where: { id: params.id },
      data: updateData,
    });

    return NextResponse.json(subscriber);
  } catch (error) {
    console.error("Error updating subscriber status:", error);
    return NextResponse.json(
      { error: "Failed to update subscriber status" },
      { status: 500 }
    );
  }
}
