import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ imdbID: string }> },
) {
  try {
    const { imdbID } = await params;

    let movie = await prisma.movie.findUnique({
      where: { imdbID },
      include: {
        reviews: {
          include: { user: { select: { id: true, username: true } } },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!movie) {
      const omdbRes = await fetch(
        `https://www.omdbapi.com/?i=${imdbID}&apikey=e8fd1f65`,
      );
      const omdbData = await omdbRes.json();

      if (omdbData.Response === "False") {
        return NextResponse.json({ error: "Movie not found" }, { status: 404 });
      }

      movie = await prisma.movie.create({
        data: {
          imdbID,
          title: omdbData.Title,
          year: omdbData.Year,
        },
        include: {
          reviews: {
            include: { user: { select: { id: true, username: true } } },
            orderBy: { createdAt: "desc" },
          },
        },
      });
    }

    return NextResponse.json({ movie });
  } catch (error) {
    console.error("Movie fetch error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
