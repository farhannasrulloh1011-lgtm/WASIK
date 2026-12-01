import { Fragment } from "react";
import Rich from "./Rich";

/**
 * Kepala section: label hairline + judul + pengantar.
 * `align="left"` untuk varian rata kiri.
 *
 * Judul bisa berupa array baris. Pemecah barisnya <br class="desktop-only">
 * (nyaris tersembunyi di mobile) — jadi HARUS disertai spasi, kalau tidak
 * dua baris akan menempel jadi "SPJdalam" saat <br> tidak dipakai.
 */
export default function SectionHead({ eyebrow, title, lead, align = "center" }) {
  const lines = Array.isArray(title) ? title : [title];

  return (
    <div className={"section-head reveal" + (align === "left" ? " left" : "")}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {lines.map((line, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <>
                <br className="desktop-only" />{" "}
              </>
            )}
            <Rich text={line} />
          </Fragment>
        ))}
      </h2>
      {lead && (
        <p>
          <Rich text={lead} />
        </p>
      )}
    </div>
  );
}
