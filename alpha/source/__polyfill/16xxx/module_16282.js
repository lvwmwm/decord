// Module ID: 16282
// Function ID: 16283
// Dependencies: [16266, 16267, 16283]

// Module 16282
import _mod16266 from "module_16266" /* 16266 */;
import _mod16267 from "module_16267" /* 16267 */;
import _mod16283 from "module_16283" /* 16283 */;

const prop = _mod16266["__core-js_shared__"] || _mod16267("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16283) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
