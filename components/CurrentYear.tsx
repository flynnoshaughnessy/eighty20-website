import { cacheLife } from "next/cache";

/** Footer year. Cached and refreshed daily so the static shell never goes stale. */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
