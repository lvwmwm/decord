// Module ID: 15958
// Function ID: 15959
// Dependencies: [15942, 15943, 15959]

// Module 15958
import _mod15942 from "module_15942" /* 15942 */;
import _mod15943 from "module_15943" /* 15943 */;
import _mod15959 from "module_15959" /* 15959 */;

const prop = _mod15942["__core-js_shared__"] || _mod15943("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod15959) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
