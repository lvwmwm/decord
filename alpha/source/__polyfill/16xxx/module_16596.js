// Module ID: 16596
// Function ID: 16597
// Dependencies: [16580, 16581, 16597]

// Module 16596
import _mod16580 from "module_16580" /* 16580 */;
import _mod16581 from "module_16581" /* 16581 */;
import _mod16597 from "module_16597" /* 16597 */;

const prop = _mod16580["__core-js_shared__"] || _mod16581("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16597) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
