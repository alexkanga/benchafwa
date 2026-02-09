import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all admins
export async function GET() {
  try {
    const admins = await db.admin.findMany({
      orderBy: { createdAt: "desc" },
    });

    const stats = await db.admin.groupBy({
      by: ["role", "status"],
      _count: true,
    });

    return NextResponse.json({
      admins,
      stats: {
        total: admins.length,
        byRole: stats.reduce((acc, stat) => {
          if (!acc.byRole[stat.role]) {
            acc.byRole[stat.role] = 0;
          }
          acc.byRole[stat.role] += stat._count;
          return acc;
        }, { byRole: {} as Record<string, number> }),
        byStatus: stats.reduce((acc, stat) => {
          if (!acc.byStatus[stat.status]) {
            acc.byStatus[stat.status] = 0;
          }
          acc.byStatus[stat.status] += stat._count;
          return acc;
        }, { byStatus: {} as Record<string, number> }),
      },
    });
  } catch (error) {
    console.error("Error fetching admins:", error);
    return NextResponse.json(
      { error: "Failed to fetch admins" },
      { status: 500 }
    );
  }
}

// POST create admin
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const admin = await db.admin.create({
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        password: body.password, // TODO: hash this in production
        role: body.role,
        status: body.status ?? "PENDING",
      },
    });

    return NextResponse.json(admin, { status: 201 });
  } catch (error: any) {
    console.error("Error creating admin:", error);
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Email already exists" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create admin" },
      { status: 500 }
    );
  }
}
