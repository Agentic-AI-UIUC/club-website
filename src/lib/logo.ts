// Width over height of a logo file: PNG header, else SVG viewBox, else SVG width/height.
export function logoRatio(file: Buffer, name: string): number {
  if (name.endsWith(".png")) return file.readUInt32BE(16) / file.readUInt32BE(20);
  const svg = file.toString("utf8");
  const box = svg.match(/viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/);
  if (box) return Number(box[1]) / Number(box[2]);
  const w = svg.match(/\bwidth="([\d.]+)/);
  const h = svg.match(/\bheight="([\d.]+)/);
  return w && h ? Number(w[1]) / Number(h[1]) : 1;
}

// Same area for every logo, so a square mark reads as large as a long wordmark.
export function logoHeight(ratio: number, area: number, max: number): number {
  return Math.min(max, Math.round(Math.sqrt(area / ratio)));
}
