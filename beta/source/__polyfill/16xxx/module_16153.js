// Module ID: 16153
// Function ID: 16154
// Dependencies: [16137, 16138, 16154]

// Module 16153
import _mod16137 from "module_16137" /* 16137 */;
import _mod16138 from "module_16138" /* 16138 */;
import _mod16154 from "module_16154" /* 16154 */;

const prop = _mod16137["__core-js_shared__"] || _mod16138("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16154) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
