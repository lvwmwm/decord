// Module ID: 16799
// Function ID: 16800
// Dependencies: [16783, 16784, 16800]

// Module 16799
import _mod16783 from "module_16783" /* 16783 */;
import _mod16784 from "module_16784" /* 16784 */;
import _mod16800 from "module_16800" /* 16800 */;

const prop = _mod16783["__core-js_shared__"] || _mod16784("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16800) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
