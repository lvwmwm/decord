// Module ID: 16286
// Function ID: 16287
// Dependencies: [16270, 16271, 16287]

// Module 16286
import _mod16270 from "module_16270" /* 16270 */;
import _mod16271 from "module_16271" /* 16271 */;
import _mod16287 from "module_16287" /* 16287 */;

const prop = _mod16270["__core-js_shared__"] || _mod16271("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16287) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
