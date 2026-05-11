import { NextResponse } from "next/server";
import { cookies } from "next/headers";

// Admin credentials — change these to your desired credentials
const ADMIN_EMAIL = "admin@audoe.ma";
const ADMIN_PASSWORD = "audoe2024";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // Create a simple auth token
      const token = Buffer.from(`admin:${Date.now()}:${ADMIN_PASSWORD}`).toString("base64");
      
      const cookieStore = await cookies();
      cookieStore.set("admin_token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { success: false, message: "Email ou mot de passe incorrect" },
      { status: 401 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
