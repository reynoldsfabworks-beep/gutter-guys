// Turns the sign's SVG into a one-page PDF and, optionally, a proof image.
// Usage: node render.cjs <sign.svg> <out.pdf> <widthIn> <heightIn> [proof.png]
const { chromium } = require("playwright");
const fs = require("fs");

(async () => {
  const [svgPath, outPdf, wIn, hIn, proof] = process.argv.slice(2);
  const svg = fs.readFileSync(svgPath, "utf8");
  const browser = await chromium.launch();
  const p = await browser.newPage();
  await p.setContent(
    `<!doctype html><html><head><style>@page{size:${wIn}in ${hIn}in;margin:0}html,body{margin:0;padding:0}svg{display:block;width:${wIn}in;height:${hIn}in}</style></head><body>${svg}</body></html>`,
  );
  await p.pdf({ path: outPdf, width: `${wIn}in`, height: `${hIn}in`, printBackground: true });
  if (proof) {
    const w = 1000;
    const h = Math.round((w * parseFloat(hIn)) / parseFloat(wIn));
    const q = await browser.newPage({ viewport: { width: w + 48, height: h + 48 } });
    await q.setContent(
      `<!doctype html><html><body style="margin:0;background:#e9edf2;padding:24px"><div style="width:${w}px;height:${h}px;box-shadow:0 2px 10px rgba(0,0,0,.25)">${svg.replace(/width="[^"]+" height="[^"]+"/, `width="${w}" height="${h}"`)}</div></body></html>`,
    );
    await q.screenshot({ path: proof });
  }
  await browser.close();
})();
