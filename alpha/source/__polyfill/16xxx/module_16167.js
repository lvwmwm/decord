// Module ID: 16167
// Function ID: 16168
// Dependencies: [16151, 16152, 16168]

// Module 16167
import _mod16151 from "module_16151" /* 16151 */;
import _mod16152 from "module_16152" /* 16152 */;
import _mod16168 from "module_16168" /* 16168 */;

const prop = _mod16151["__core-js_shared__"] || _mod16152("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16168) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
