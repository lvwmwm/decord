// Module ID: 16729
// Function ID: 16730
// Dependencies: [16713, 16714, 16730]

// Module 16729
import _mod16713 from "module_16713" /* 16713 */;
import _mod16714 from "module_16714" /* 16714 */;
import _mod16730 from "module_16730" /* 16730 */;

const prop = _mod16713["__core-js_shared__"] || _mod16714("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16730) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
