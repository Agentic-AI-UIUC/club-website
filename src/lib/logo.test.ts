import { describe, expect, test } from "bun:test";
import { logoHeight, logoRatio } from "./logo";

const png = (w: number, h: number) => {
  const buf = Buffer.alloc(24);
  buf.write("\x89PNG\r\n\x1a\n", 0, "binary");
  buf.writeUInt32BE(w, 16);
  buf.writeUInt32BE(h, 20);
  return buf;
};

describe("logo sizing", () => {
  test("reads a PNG's width and height from its header", () => {
    expect(logoRatio(png(400, 100), "a.png")).toBe(4);
  });

  test("reads an SVG's viewBox, falling back to width and height", () => {
    expect(logoRatio(Buffer.from('<svg viewBox="10 0 300 100">'), "a.svg")).toBe(3);
    expect(logoRatio(Buffer.from('<svg width="50px" height="100px">'), "a.svg")).toBe(0.5);
  });

  test("every logo gets the same area, capped for tall marks", () => {
    expect(logoHeight(4, 3600, 64)).toBe(30);
    expect(logoHeight(1, 3600, 64)).toBe(60);
    expect(logoHeight(0.5, 3600, 64)).toBe(64);
  });
});
