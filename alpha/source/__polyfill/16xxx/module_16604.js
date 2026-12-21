// Module ID: 16604
// Function ID: 16605
// Dependencies: [16588, 16589, 16605]

// Module 16604
import _mod16588 from "module_16588" /* 16588 */;
import _mod16589 from "module_16589" /* 16589 */;
import _mod16605 from "module_16605" /* 16605 */;

const prop = _mod16588["__core-js_shared__"] || _mod16589("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16605) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
