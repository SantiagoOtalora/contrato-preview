import { parse } from "node-html-parser";
import fs from "node:fs";
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const styleObj = (css) => {
  const o = {};
  for (const d of css.split(";")) {
    const i = d.indexOf(":");
    if (i < 0) continue;
    const k = d.slice(0, i).trim();
    const v = d.slice(i + 1).trim();
    if (!k) continue;
    o[k.startsWith("--") ? k : camel(k)] = v;
  }
  return JSON.stringify(o);
};
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const attrMap = { class: "className", for: "htmlFor", "xmlns:xlink": "xmlnsXlink", "xlink:href": "xlinkHref" };
function node(n) {
  if (n.nodeType === 3) {
    const t = dec(n.rawText);
    if (!t.trim()) return "";
    return `{${JSON.stringify(t.replace(/\s+/g, " "))}}`;
  }
  if (n.nodeType !== 1) return "";
  const tag = n.rawTagName;
  let attrs = "";
  for (const [k, v] of Object.entries(n.attributes)) {
    if (k.startsWith("data-pencil") || k.startsWith("data-icon")) continue;
    if (k === "style") attrs += ` style={${styleObj(dec(v))}}`;
    else attrs += ` ${attrMap[k] ?? camel(k)}=${JSON.stringify(dec(v))}`;
  }
  const kids = n.childNodes.map(node).join("");
  if (!kids) return `<${tag}${attrs} />`;
  return `<${tag}${attrs}>${kids}</${tag}>`;
}
const [, , src, out, name] = process.argv;
const root = parse(fs.readFileSync(src, "utf8")).querySelector("body");
const first = root.childNodes.find((c) => c.nodeType === 1 && c.rawTagName === "div");
fs.writeFileSync(out, `export function ${name}() {\n  return (\n    ${node(first)}\n  );\n}\n`);
