import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all KPI families
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get("search");
    const includeInactive = searchParams.get("includeInactive") === "true";

    const where: any = {};

    if (search) {
      where.OR = [
        { nameFr: { contains: search } },
        { nameEn: { contains: search } },
      ];
    }

    const families = await db.kPIFamily.findMany({
      where,
      include: {
        kpis: includeInactive ? undefined : { where: { status: "ACTIVE" } },
      },
      orderBy: { order: "asc" },
    });

    return NextResponse.json({
      families: families.map((fam) => ({
        ...fam,
        kpiCount: fam.kpis.length,
        activeKpiCount: fam.kpis.filter((kpi) => kpi.status === "ACTIVE").length,
      })),
    });
  } catch (error) {
    console.error("Error fetching KPI families:", error);
    return NextResponse.json(
      { error: "Failed to fetch KPI families" },
      { status: 500 }
    );
  }
}

// POST create KPI family
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const family = await db.kPIFamily.create({
      data: {
        nameFr: body.nameFr,
        nameEn: body.nameEn,
        descriptionFr: body.descriptionFr,
        descriptionEn: body.descriptionEn,
        icon: body.icon,
        order: body.order ?? 0,
      },
    });

    return NextResponse.json(family, { status: 201 });
  } catch (error) {
    console.error("Error creating KPI family:", error);
    return NextResponse.json(
      { error: "Failed to create KPI family" },
      { status: 500 }
    );
  }
}
