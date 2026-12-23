// Module ID: 16727
// Function ID: 16728
// Dependencies: [16711, 16712, 16728]

// Module 16727
import _mod16711 from "module_16711" /* 16711 */;
import _mod16712 from "module_16712" /* 16712 */;
import _mod16728 from "module_16728" /* 16728 */;

const prop = _mod16711["__core-js_shared__"] || _mod16712("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16728) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
