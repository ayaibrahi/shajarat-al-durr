import { readFileSync, writeFileSync } from "node:fs";

const source = new URL("./src/", import.meta.url);
const read = (name) => readFileSync(new URL(name, source), "utf8");
const types = { jpg: "image/jpeg", png: "image/png", woff2: "font/woff2" };
function embed(path) {
  const extension = path.split(".").pop();
  const bytes = readFileSync(new URL(path, source));
  return "data:" + types[extension] + ";base64," + bytes.toString("base64");
}

const dishFiles = {
  tarb: "tarb", shrimp: "shrimp", mixed: "heritage-table", molokhia: "molokhia",
  fattah: "fattah", pigeon: "pigeon", kofta: "kofta", rice: "rice", fish: "fish",
  "om-ali": "om-ali", hibiscus: "hibiscus",
};
const photos = Object.fromEntries(Object.entries(dishFiles).map(([id, file]) => [
  id, embed("assets/" + file + ".jpg"),
]));
const licenses = ["cairo", "manrope"].map(face => read("assets/OFL-" + face + ".txt")).join("\n");
const css = read("styles.css").replace(/assets\/[\w.-]+/g, embed);
const script = "const dishPhotos = " + JSON.stringify(photos) + ";\n" + read("app.js");
const html = read("index.html")
  .replace(/assets\/[\w.-]+/g, embed)
  .replace('<link rel="stylesheet" href="styles.css">', () => "<style>\n" + css + "\n</style>")
  .replace('<script src="app.js" defer></script>', "")
  .replace("</body>", () => "<script>\n" + script + "\n</script>\n<!--\n" + licenses + "\n-->\n</body>");
writeFileSync(new URL("./dist/index.html", import.meta.url), html);
