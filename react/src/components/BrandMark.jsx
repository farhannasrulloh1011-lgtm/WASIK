/**
 * Mark merek = LOGO ASLI (Design/Logo → react/public).
 *
 *   mode ASIK → ./logo-asik.png
 *   mode ARB  → ./logo-arb.png
 *
 * URL per mode disimpan di `brand.logo` masing-masing berkas data
 * (src/data/asik.js / arb.js) sehingga komponen ini cukup membaca
 * `useContent()` — sama seperti komponen lain, tanpa tahu mode aktif.
 *
 * Tidak ada lagi sprite <symbol>: cukup satu <img> dengan alt="" karena
 * <a class="brand"> di sekitarnya sudah punya aria-label nama merek.
 */
import { useContent } from "../hooks/useMode";

export default function BrandMark({ as = "span", className = "brand-mark" }) {
  const { brand } = useContent();
  const Tag = as;
  return (
    <Tag className={className}>
      <img className="brand-logo" src={brand.logo} alt="" />
    </Tag>
  );
}
