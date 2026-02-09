import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all KPIs
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get("search");
    const familyId = searchParams.get("familyId");
    const type = searchParams.get("type");
    const includeInactive = searchParams.get("includeInactive") === "true";

    const where: any = {};

    if (search) {
      where.OR = [
        { nameFr: { contains: search } },
        { nameEn: { contains: search } },
        { code: { contains: search } },
      ];
    }

    if (familyId) {
      where.familyId = parseInt(familyId);
    }

    if (type) {
      where.type = type;
    }

    if (!includeInactive) {
      where.status = "ACTIVE";
    }

    const kpis = await db.kPI.findMany({
      where,
      include: {
        family: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ kpis });
  } catch (error) {
    console.error("Error fetching KPIs:", error);
    return NextResponse.json(
      { error: "Failed to fetch KPIs" },
      { status: 500 }
    );
  }
}

// POST create KPI
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const kpi = await db.kPI.create({
      data: {
        code: body.code,
        nameFr: body.nameFr,
        nameEn: body.nameEn,
        descriptionFr: body.descriptionFr,
        descriptionEn: body.descriptionEn,
        calculationFr: body.calculationFr,
        calculationEn: body.calculationEn,
        measure: body.measure,
        periodicity: body.periodicity,
        type: body.type,
        status: body.status ?? "ACTIVE",
        access: body.access ?? "MEMBER",
        familyId: body.familyId,
      },
    });

    return NextResponse.json(kpi, { status: 201 });
  } catch (error: any) {
    console.error("Error creating KPI:", error);
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "KPI code already exists" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create KPI" },
      { status: 500 }
    );
  }
}
