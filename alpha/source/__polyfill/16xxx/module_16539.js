// Module ID: 16539
// Function ID: 16540
// Dependencies: [16523, 16524, 16540]

// Module 16539
import _mod16523 from "module_16523" /* 16523 */;
import _mod16524 from "module_16524" /* 16524 */;
import _mod16540 from "module_16540" /* 16540 */;

const prop = _mod16523["__core-js_shared__"] || _mod16524("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16540) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
