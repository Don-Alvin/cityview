import { renderBrandIcon } from "@/components/brand-images";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return renderBrandIcon(size.width);
}
