"use client";

import { useEffect } from "react";
import { captureUtm } from "@/lib/utm";

/** Records UTM params from the landing URL into sessionStorage. Renders nothing. */
export function UtmCapture() {
  useEffect(() => {
    captureUtm();
  }, []);
  return null;
}
