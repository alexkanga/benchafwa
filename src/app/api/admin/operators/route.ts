import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all operators
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const country = searchParams.get("country");

    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { code: { contains: search } },
        { city: { contains: search } },
        { email: { contains: search } },
      ];
    }

    if (country) {
      where.country = country;
    }

    const operators = await db.operator.findMany({
      where,
      include: {
        category: true,
      },
      orderBy: { createdAt: "desc" },
    });

    const stats = await db.operator.groupBy({
      by: ["status"],
      _count: true,
    });

    return NextResponse.json({
      operators,
      stats: {
        total: operators.length,
        byStatus: stats.reduce((acc, stat) => {
          acc[stat.status] = stat._count;
          return acc;
        }, {} as Record<string, number>),
      },
    });
  } catch (error) {
    console.error("Error fetching operators:", error);
    return NextResponse.json(
      { error: "Failed to fetch operators" },
      { status: 500 }
    );
  }
}

// POST create operator
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const operator = await db.operator.create({
      data: {
        code: body.code,
        name: body.name,
        sigle: body.sigle,
        email: body.email,
        phone: body.phone,
        website: body.website,
        address: body.address,
        categoryId: body.categoryId,
        isMember: body.isMember ?? false,
        status: body.status ?? "ACTIVE",
        creationDate: body.creationDate,
        capital: body.capital,
        personnel: body.personnel,
        orgType: body.orgType,
        country: body.country,
        region: body.region,
        city: body.city,
        revenue: body.revenue,
        employees: body.employees,
        menEmployees: body.menEmployees,
        womenEmployees: body.womenEmployees,
        categoryType: body.categoryType,
      },
    });

    return NextResponse.json(operator, { status: 201 });
  } catch (error: any) {
    console.error("Error creating operator:", error);
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Operator code already exists" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create operator" },
      { status: 500 }
    );
  }
}
