import { cookies } from "next/headers";
import { verifyToken } from "./jwt";
import { prisma } from "./prisma";

// Returns the decoded JWT payload (userId, username, role)
export async function getAuthUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return null;

  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}

// Returns the full user from DB if authenticated, or null
export async function getAuthUserFromDB() {
  const authUser = await getAuthUser();
  if (!authUser) return null;

  const user = await prisma.user.findUnique({
    where: { id: authUser.userId },
    select: { id: true, username: true, email: true, role: true, createdAt: true },
  });

  return user;
}

// Returns the user only if they are an ADMIN
export async function requireAdmin() {
  const user = await getAuthUserFromDB();
  if (!user || user.role !== "ADMIN") {
    return null;
  }
  return user;
}
