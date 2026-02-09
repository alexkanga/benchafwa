import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { SubscriptionFormula } from "@prisma/client";

// GET all subscribers
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get("status");
    const search = searchParams.get("search");

    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (search) {
      where.OR = [
        { firstName: { contains: search } },
        { lastName: { contains: search } },
        { email: { contains: search } },
        { organization: { contains: search } },
      ];
    }

    const subscribers = await db.subscriber.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      subscribers,
      stats: {
        total: subscribers.length,
      },
    });
  } catch (error) {
    console.error("Error fetching subscribers:", error);
    return NextResponse.json(
      { error: "Failed to fetch subscribers" },
      { status: 500 }
    );
  }
}

// POST create subscriber
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const subscriber = await db.subscriber.create({
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        phone: body.phone,
        password: body.password, // TODO: hash this in production
        gender: body.gender,
        organization: body.organization,
        position: body.position,
        organizationType: body.organizationType,
        continent: body.continent,
        country: body.country,
        nationality: body.nationality,
        age: body.age,
        isAaeamember: body.isAaeamember,
        memberType: body.memberType,
        memberCode: body.memberCode,
        website: body.website,
        address: body.address,
        subscriptionId: body.subscriptionId,
      },
    });

    return NextResponse.json(subscriber, { status: 201 });
  } catch (error: any) {
    console.error("Error creating subscriber:", error);
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Email already exists" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create subscriber" },
      { status: 500 }
    );
  }
}
