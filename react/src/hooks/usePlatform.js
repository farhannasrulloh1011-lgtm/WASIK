import { useEffect, useState } from "react";
import { detectPlatform } from "../lib/platform";

/** Deteksi OS sekali saat mount; dipakai Hero (label tombol) dan Download (kartu ditandai). */
export default function usePlatform() {
  const [platform, setPlatform] = useState(() => detectPlatform());

  useEffect(() => {
    setPlatform(detectPlatform());
  }, []);

  return platform;
}
