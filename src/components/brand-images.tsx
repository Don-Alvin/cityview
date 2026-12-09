import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const logo = await readFile(join(process.cwd(), "public/images/logo.jpeg"), "base64");
export const logoSrc = `data:image/jpeg;base64,${logo}`;
export const logoBackground = "#f7f7f7";

export function renderBrandIcon(size: number) {
  // The monogram occupies the top of the supplied lockup, above the two lines of text.
  const cropSize = 460;
  const cropLeft = 93;
  const markSize = Math.round(size * 0.85);
  const scale = markSize / cropSize;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: size, height: size, alignItems: "center", justifyContent: "center", background: logoBackground }}>
        <div style={{ display: "flex", position: "relative", width: markSize, height: markSize, overflow: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders the source JPEG into a PNG. */}
          <img
            src={logoSrc}
            alt=""
            width={Math.round(723 * scale)}
            height={Math.round(609 * scale)}
            style={{ position: "absolute", left: -Math.round(cropLeft * scale), top: 0 }}
          />
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}
