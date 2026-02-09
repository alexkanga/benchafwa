import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single admin
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const admin = await db.admin.findUnique({
      where: { id: params.id },
    });

    if (!admin) {
      return NextResponse.json(
        { error: "Admin not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(admin);
  } catch (error) {
    console.error("Error fetching admin:", error);
    return NextResponse.json(
      { error: "Failed to fetch admin" },
      { status: 500 }
    );
  }
}

// PUT update admin
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const existingAdmin = await db.admin.findUnique({
      where: { id: params.id },
    });

    if (!existingAdmin) {
      return NextResponse.json(
        { error: "Admin not found" },
        { status: 404 }
      );
    }

    // Check if trying to remove last Super Admin
    if (
      existingAdmin.role === "SUPER_ADMIN" &&
      body.role &&
      body.role !== "SUPER_ADMIN"
    ) {
      const superAdminCount = await db.admin.count({
        where: { role: "SUPER_ADMIN" },
      });

      if (superAdminCount <= 1) {
        return NextResponse.json(
          { error: "Cannot remove the last Super Admin" },
          { status: 400 }
        );
      }
    }

    const admin = await db.admin.update({
      where: { id: params.id },
      data: {
        ...body,
        lastLoginAt: body.lastLoginAt || existingAdmin.lastLoginAt,
      },
    });

    return NextResponse.json(admin);
  } catch (error) {
    console.error("Error updating admin:", error);
    return NextResponse.json(
      { error: "Failed to update admin" },
      { status: 500 }
    );
  }
}

// DELETE admin
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const admin = await db.admin.findUnique({
      where: { id: params.id },
    });

    if (!admin) {
      return NextResponse.json(
        { error: "Admin not found" },
        { status: 404 }
      );
    }

    // Prevent deleting the last Super Admin
    if (admin.role === "SUPER_ADMIN") {
      const superAdminCount = await db.admin.count({
        where: { role: "SUPER_ADMIN" },
      });

      if (superAdminCount <= 1) {
        return NextResponse.json(
          { error: "Cannot delete the last Super Admin" },
          { status: 400 }
        );
      }
    }

    await db.admin.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting admin:", error);
    return NextResponse.json(
      { error: "Failed to delete admin" },
      { status: 500 }
    );
  }
}
