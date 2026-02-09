import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all formulas
export async function GET() {
  try {
    const formulas = await db.subscriptionFormula.findMany({
      orderBy: { order: "asc" },
    });

    return NextResponse.json({ formulas });
  } catch (error) {
    console.error("Error fetching formulas:", error);
    return NextResponse.json(
      { error: "Failed to fetch formulas" },
      { status: 500 }
    );
  }
}

// POST create formula
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const formula = await db.subscriptionFormula.create({
      data: {
        nameFr: body.nameFr,
        nameEn: body.nameEn,
        descriptionFr: body.descriptionFr,
        descriptionEn: body.descriptionEn,
        price: body.price,
        featuresFr: body.featuresFr,
        featuresEn: body.featuresEn,
        visible: body.visible ?? true,
        order: body.order ?? 0,
      },
    });

    return NextResponse.json(formula, { status: 201 });
  } catch (error) {
    console.error("Error creating formula:", error);
    return NextResponse.json(
      { error: "Failed to create formula" },
      { status: 500 }
    );
  }
}
