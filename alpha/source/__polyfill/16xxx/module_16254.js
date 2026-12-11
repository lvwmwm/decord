// Module ID: 16254
// Function ID: 16255
// Dependencies: [16238, 16239, 16255]

// Module 16254
import _mod16238 from "module_16238" /* 16238 */;
import _mod16239 from "module_16239" /* 16239 */;
import _mod16255 from "module_16255" /* 16255 */;

const prop = _mod16238["__core-js_shared__"] || _mod16239("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16255) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
