import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const resumePath = path.join(
    process.cwd(),
    "public",
    "Kumari_Vrishti_AI_Developer_Resume_tex.pdf"
  );
  const exists = fs.existsSync(resumePath);
  return NextResponse.json({ exists });
}
