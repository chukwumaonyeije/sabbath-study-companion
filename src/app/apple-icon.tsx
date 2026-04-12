import { ImageResponse } from "next/og";
import { BookIcon } from "./icon-base";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <BookIcon size={180} strokeWidth={14} rounded={42} pageAccent={false} />,
    {
      ...size,
    }
  );
}
