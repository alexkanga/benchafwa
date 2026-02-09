import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all home section items
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const section = searchParams.get("section"); // 'first' or 'second'

    const where: any = {};
    if (section) {
      where.section = section;
    }

    const items = await db.homeSectionItem.findMany({
      where,
      orderBy: { order: "asc" },
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error("Error fetching home section items:", error);
    return NextResponse.json(
      { error: "Failed to fetch home section items" },
      { status: 500 }
    );
  }
}

// POST create home section item
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const item = await db.homeSectionItem.create({
      data: {
        section: body.section,
        image: body.image,
        imageEn: body.imageEn,
        titleFr: body.titleFr,
        titleEn: body.titleEn,
        descriptionFr: body.descriptionFr,
        descriptionEn: body.descriptionEn,
        link: body.link,
        type: body.type,
        active: body.active ?? true,
        order: body.order ?? 0,
      },
    });

    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error("Error creating home section item:", error);
    return NextResponse.json(
      { error: "Failed to create home section item" },
      { status: 500 }
    );
  }
}
