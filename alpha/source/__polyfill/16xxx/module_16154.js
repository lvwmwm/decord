// Module ID: 16154
// Function ID: 16155
// Dependencies: [16138, 16139, 16155]

// Module 16154
import _mod16138 from "module_16138" /* 16138 */;
import _mod16139 from "module_16139" /* 16139 */;
import _mod16155 from "module_16155" /* 16155 */;

const prop = _mod16138["__core-js_shared__"] || _mod16139("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16155) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
