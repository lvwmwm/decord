// Module ID: 15756
// Function ID: 15757
// Dependencies: [15740, 15741, 15757]

// Module 15756
import _mod15740 from "module_15740" /* 15740 */;
import _mod15741 from "module_15741" /* 15741 */;
import _mod15757 from "module_15757" /* 15757 */;

const prop = _mod15740["__core-js_shared__"] || _mod15741("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod15757) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
