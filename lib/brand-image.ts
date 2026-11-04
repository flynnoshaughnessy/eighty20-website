import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Reads a file from /public and returns it as a data URL for next/og ImageResponse. */
export async function publicFileDataUrl(publicPath: string): Promise<string> {
  const buf = await readFile(join(process.cwd(), "public", publicPath.replace(/^\//, "")));
  return `data:image/png;base64,${buf.toString("base64")}`;
}
