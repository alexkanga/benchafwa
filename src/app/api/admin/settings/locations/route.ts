import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all continents with countries
export async function GET() {
  try {
    const continents = await db.continent.findMany({
      include: {
        countries: {
          include: {
            regions: true,
          },
        },
      },
      orderBy: { nameFr: "asc" },
    });

    const stats = {
      totalContinents: continents.length,
      totalCountries: continents.reduce((sum, c) => sum + c.countries.length, 0),
      totalRegions: continents.reduce((sum, c) => sum + c.countries.reduce((rs, country) => rs + country.regions.length, 0), 0),
    };

    return NextResponse.json({ continents, stats });
  } catch (error) {
    console.error("Error fetching locations:", error);
    return NextResponse.json(
      { error: "Failed to fetch locations" },
      { status: 500 }
    );
  }
}

// POST create continent
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const continent = await db.continent.create({
      data: {
        nameFr: body.nameFr,
        nameEn: body.nameEn,
      },
    });

    return NextResponse.json(continent, { status: 201 });
  } catch (error) {
    console.error("Error creating continent:", error);
    return NextResponse.json(
      { error: "Failed to create continent" },
      { status: 500 }
    );
  }
}
