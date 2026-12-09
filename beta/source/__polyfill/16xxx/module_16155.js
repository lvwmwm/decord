// Module ID: 16155
// Function ID: 16156
// Dependencies: [16139, 16140, 16156]

// Module 16155
import _mod16139 from "module_16139" /* 16139 */;
import _mod16140 from "module_16140" /* 16140 */;
import _mod16156 from "module_16156" /* 16156 */;

const prop = _mod16139["__core-js_shared__"] || _mod16140("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16156) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
