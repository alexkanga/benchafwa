import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all slides
export async function GET(request: NextRequest) {
  try {
    const slides = await db.homeSlide.findMany({
      orderBy: { order: "asc" },
    });

    return NextResponse.json({ slides });
  } catch (error) {
    console.error("Error fetching slides:", error);
    return NextResponse.json(
      { error: "Failed to fetch slides" },
      { status: 500 }
    );
  }
}

// POST create slide
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const slide = await db.homeSlide.create({
      data: {
        image: body.image,
        imageEn: body.imageEn,
        titleFr: body.titleFr,
        titleEn: body.titleEn,
        descriptionFr: body.descriptionFr,
        descriptionEn: body.descriptionEn,
        active: body.active ?? true,
        order: body.order ?? 0,
      },
    });

    return NextResponse.json(slide, { status: 201 });
  } catch (error) {
    console.error("Error creating slide:", error);
    return NextResponse.json(
      { error: "Failed to create slide" },
      { status: 500 }
    );
  }
}
