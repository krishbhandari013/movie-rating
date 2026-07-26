import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser } from "@/lib/auth";
import { reviewSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const authUser = await getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = reviewSchema.safeParse(body);
    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      return NextResponse.json({ error: "Validation failed", errors }, { status: 400 });
    }

    const { rating, comment, imdbID } = parsed.data;

    let movie = await prisma.movie.findUnique({ where: { imdbID } });

    if (!movie) {
      const omdbRes = await fetch(
        `https://www.omdbapi.com/?i=${imdbID}&apikey=e8fd1f65`,
      );
      const omdbData = await omdbRes.json();

      if (omdbData.Response === "False") {
        return NextResponse.json({ error: "Movie not found" }, { status: 404 });
      }

      movie = await prisma.movie.create({
        data: { imdbID, title: omdbData.Title, year: omdbData.Year },
      });
    }

    const existingReview = await prisma.review.findUnique({
      where: { userId_movieId: { userId: authUser.userId, movieId: movie.id } },
    });

    if (existingReview) {
      return NextResponse.json(
        { error: "You have already reviewed this movie" },
        { status: 409 },
      );
    }

    const review = await prisma.review.create({
      data: {
        rating,
        comment,
        userId: authUser.userId,
        movieId: movie.id,
      },
      include: {
        user: { select: { id: true, username: true } },
      },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    console.error("Review creation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
