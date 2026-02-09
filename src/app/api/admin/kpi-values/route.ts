import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all KPI values
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const operatorId = searchParams.get("operatorId");
    const familyId = searchParams.get("familyId");
    const year = searchParams.get("year");
    const status = searchParams.get("status");
    const kpiId = searchParams.get("kpiId");

    const where: any = {};

    if (operatorId) {
      where.operatorId = parseInt(operatorId);
    }

    if (kpiId) {
      where.kpiId = parseInt(kpiId);
    }

    if (familyId) {
      where.kpi = {
        familyId: parseInt(familyId),
      };
    }

    if (year) {
      where.period = {
        contains: year,
      };
    }

    if (status) {
      where.status = status;
    }

    const kpiValues = await db.kPIValue.findMany({
      where,
      include: {
        operator: true,
        kpi: {
          include: {
            family: true,
          },
        },
      },
      orderBy: [
        { period: "desc" },
        { createdAt: "desc" },
      ],
    });

    return NextResponse.json({ kpiValues });
  } catch (error) {
    console.error("Error fetching KPI values:", error);
    return NextResponse.json(
      { error: "Failed to fetch KPI values" },
      { status: 500 }
    );
  }
}

// POST create KPI value
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const kpiValue = await db.kPIValue.create({
      data: {
        operatorId: body.operatorId,
        kpiId: body.kpiId,
        period: body.period,
        value: body.value,
        target: body.target,
        progression: body.progression,
        status: body.status ?? "PENDING",
      },
    });

    return NextResponse.json(kpiValue, { status: 201 });
  } catch (error) {
    console.error("Error creating KPI value:", error);
    return NextResponse.json(
      { error: "Failed to create KPI value" },
      { status: 500 }
    );
  }
}
