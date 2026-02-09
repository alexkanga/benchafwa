import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all operator categories
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get("search");

    const where: any = {};

    if (search) {
      where.OR = [
        { nameFr: { contains: search } },
        { nameEn: { contains: search } },
      ];
    }

    const categories = await db.operatorCategory.findMany({
      where,
      include: {
        operators: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      categories: categories.map((cat) => ({
        ...cat,
        operatorCount: cat.operators.length,
      })),
    });
  } catch (error) {
    console.error("Error fetching operator categories:", error);
    return NextResponse.json(
      { error: "Failed to fetch operator categories" },
      { status: 500 }
    );
  }
}

// POST create operator category
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const category = await db.operatorCategory.create({
      data: {
        nameFr: body.nameFr,
        nameEn: body.nameEn,
      },
    });

    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error("Error creating operator category:", error);
    return NextResponse.json(
      { error: "Failed to create operator category" },
      { status: 500 }
    );
  }
}
